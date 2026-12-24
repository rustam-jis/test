import { agencyTotal, lifeStages, oldStops, serviceTotal, storyTiles } from '../../data/aboutStory'
import { bounce, clamp, inOut, mix, mixColor, noise, out, outBack, range, smooth, type Rgb } from './math'
import { makeFigure, makeSprite, SPRITE_RATIO, type Figure, type Palette, type Sprite } from './sprites'
import { chat, disc, finale, planet, stops, strike, strikeEnd, verbs } from './timeline'

/*
 * Draws the story. Scrolling sets the target time; the stage eases towards it, so wheel steps feel smooth.
 * One blue dot (the dot of the mygov logo) is always on screen and becomes whatever the scene needs:
 * logo dot → runner between offices → sun of 32 agencies → dial of 840 services → planet of life stages →
 * bullet → pen that strikes words out → full stop → "typing…" → avatar → the whole sky.
 * Text is HTML (under or over the canvas); this file only moves it.
 */

type DotKey = {
  t: number
  x: number
  y: number
  r: number
  /** Jump height of the way here, px. */
  hop?: number
  /** Keep the top edge, not the centre, on a straight line (small dot ↔ planet). */
  edge?: boolean
}

type Options = {
  scroller: HTMLElement
  stage: HTMLElement
  canvas: HTMLCanvasElement
  /** The leave button: rests bottom left, moves under the last line in the finale. */
  exit: HTMLElement
}

const BRAND: Rgb = [45, 127, 250] // color-brand-primary (light) = logo dot in both themes
const LIGHT: Rgb = [66, 143, 255]
const DEEP: Rgb = [18, 76, 205]
/** SkyHero's clouds backdrop, a little deeper in the middle so white text stays readable. */
const SKY: Rgb[] = [
  [15, 82, 212],
  [26, 102, 232],
  [111, 176, 255],
]

const TAU = Math.PI * 2
const RINGS = [7, 11, 14] // 32 agencies
const TICKS = 84 // one tick = 10 services

export function startStage({ scroller, stage, canvas, exit }: Options) {
  const ctx = canvas.getContext('2d')!
  const one = (selector: string) => stage.querySelector<HTMLElement>(selector)!
  const all = (selector: string) => [...stage.querySelectorAll<HTMLElement>(selector)]

  /* ── DOM the stage moves ─────────────────────────────── */

  const blocks = all('[data-in]').map((el) => {
    const words = [...el.querySelectorAll<HTMLElement>('[data-word]')]
    return { parts: words.length ? words : [el], from: Number(el.dataset.in), to: Number(el.dataset.out), shown: true }
  })
  const introParts = all('[data-enter]')
  const hint = one('[data-hint]')
  const stopEls = all('[data-stop]')
  const figureEls = all('[data-figure]').map((el) => ({
    el,
    number: el.querySelector<HTMLElement>('[data-number]')!,
    label: el.querySelector<HTMLElement>('[data-label]')!,
  }))
  const ageEl = one('[data-age]')
  const ageNumber = one('[data-age-number]')
  const stageEls = all('[data-life]')
  const verbEls = all('[data-verb]')
  const cardEls = all('[data-card]')
  const goneEls = all('[data-gone]')
  const strikeEls = all('[data-strike]')
  const questionEl = one('[data-question]')
  const typingEl = one('[data-typing]')
  const answerEl = one('[data-answer]')
  const avatarIcon = one('[data-avatar-icon]')
  const signIn = one('[data-sign-in]')

  /* ── Size-dependent layout ───────────────────────────── */

  let W = 0
  let H = 0
  let dpr = 1
  let wide = true
  let keys: DotKey[] = []
  let hub = { x: 0, y: 0 }
  let rDisc = 0
  let rDial = 0
  let rPlanet = 0
  let horizon = 0
  let logoDot = { x: 0, y: 0, r: 0 }
  let stopBoxes: { x: number; y: number; h: number }[] = []
  let exitHome = { x: 0, y: 0 }
  let exitGoal = { x: 0, y: 0 }

  /** Untransformed box of an element inside the stage. */
  const boxOf = (el: HTMLElement, root: HTMLElement = stage) => {
    let x = 0
    let y = 0
    let node: HTMLElement | null = el
    while (node && node !== root) {
      x += node.offsetLeft
      y += node.offsetTop
      node = node.offsetParent as HTMLElement | null
    }
    return { x, y, w: el.offsetWidth, h: el.offsetHeight }
  }
  const centreOf = (el: HTMLElement) => {
    const b = boxOf(el)
    return { x: b.x + b.w / 2, y: b.y + b.h / 2, r: b.w / 2 }
  }

  function measure() {
    W = stage.clientWidth
    H = stage.clientHeight
    wide = W >= 768
    dpr = Math.min(window.devicePixelRatio || 1, 2)
    canvas.width = Math.round(W * dpr)
    canvas.height = Math.round(H * dpr)

    hub = { x: W / 2, y: H * (wide ? 0.575 : 0.56) }
    rDial = wide ? Math.min(H * 0.2, W * 0.17) : Math.min(W * 0.24, H * 0.15)
    rDisc = rDial * 0.72
    rPlanet = Math.max(W * 0.72, H * 0.95)
    horizon = H * (wide ? 0.6 : 0.54)
    stage.style.setProperty('--dial', `${rDial}px`)
    stage.style.setProperty('--horizon', `${horizon}px`)

    logoDot = centreOf(one('[data-anchor="logo"]'))
    stopBoxes = stopEls.map((el) => ({ x: el.offsetLeft, y: el.offsetTop, h: el.offsetHeight }))

    exitHome = { x: exit.offsetLeft, y: exit.offsetTop + exit.offsetHeight / 2 }
    const goal = centreOf(one('[data-anchor="exit"]'))
    exitGoal = { x: goal.x, y: goal.y }

    keys = dotKeys()
  }

  function dotKeys(): DotKey[] {
    const list: DotKey[] = []
    const add = (key: DotKey) => list.push(key)
    const runner = wide ? 12 : 9

    add({ t: 0.12, ...logoDot })
    stopBoxes.forEach((box, i) => {
      const t = stops.start + i * stops.step
      const landed = { x: box.x, y: box.y - box.h / 2 - runner, r: runner }
      add({ t, ...landed, hop: H * (wide ? 0.15 : 0.09) })
      add({ t: t + 0.05, ...landed })
    })
    add({ t: disc.in, ...hub, r: rDisc })
    add({ t: disc.openDial[0], ...hub, r: rDisc })
    add({ t: disc.openDial[1], ...hub, r: rDial })
    add({ t: disc.out, ...hub, r: rDial })
    const world = { x: W / 2, y: horizon + rPlanet, r: rPlanet }
    add({ t: planet.in, ...world, edge: true })
    add({ t: planet.out, ...world })

    all('[data-bullet]').forEach((el, i) => {
      const bullet = centreOf(el)
      const t = verbs.start + i * verbs.step
      add({ t, ...bullet, edge: i === 0 })
      add({ t: t + verbs.step - 0.16, ...bullet })
    })

    goneEls.forEach((el, i) => {
      const word = boxOf(el)
      const r = Math.max(5, word.h * 0.085)
      const y = word.y + word.h * 0.54
      const t = strike.start + i * strike.step
      add({ t, x: word.x - r, y, r, hop: i === 0 ? 0 : word.h * 0.25 })
      add({ t: t + strike.draw, x: word.x + word.w + r, y, r })
    })

    const period = centreOf(one('[data-anchor="period"]'))
    add({ t: chat.period, ...period, hop: H * 0.12 })
    add({ t: chat.periodEnd, ...period })
    const typing = centreOf(typingEl)
    add({ t: chat.typing, x: typing.x, y: typing.y, r: 4.5, hop: H * 0.06 })
    add({ t: chat.typingEnd, x: typing.x, y: typing.y, r: 4.5 })
    const avatar = centreOf(one('[data-anchor="avatar"]'))
    add({ t: chat.avatar, ...avatar })
    add({ t: chat.out, ...avatar })
    add({ t: finale.centre, x: W / 2, y: H / 2, r: rDisc * 0.45 })
    add({ t: finale.inhaled, x: W / 2, y: H / 2, r: rDisc * 0.9 })
    add({ t: finale.burst, x: W / 2, y: H / 2, r: Math.hypot(W, H) * 0.52 })
    return list
  }

  function dotAt(t: number) {
    if (t <= keys[0].t) return keys[0]
    const i = keys.findIndex((key) => key.t >= t)
    if (i < 0) return keys[keys.length - 1]
    const a = keys[i - 1]
    const b = keys[i]
    const raw = range(t, a.t, b.t)
    const k = b.hop ? smooth(raw) : inOut(raw)
    // Sizes multiply rather than add, so growing from 5 to 1000px looks even
    const r = a.r === b.r ? a.r : Math.exp(mix(Math.log(a.r), Math.log(b.r), k))
    const y = b.edge ? mix(a.y - a.r, b.y - b.r, k) + r : mix(a.y, b.y, k)
    return { x: mix(a.x, b.x, k), y: y - (b.hop ?? 0) * 4 * raw * (1 - raw), r }
  }

  /* ── Art ─────────────────────────────────────────────── */

  let alive = true
  let colors = { ink: '#1c1c1c', line: '#cccccc' }
  const sprites: (Sprite | null)[] = storyTiles.map(() => null)
  const figures: (Figure | null)[] = lifeStages.map(() => null)

  function paintArt() {
    const css = getComputedStyle(stage)
    const color = (token: string) => css.getPropertyValue(token.replace(/^var\(|\)$/g, '')).trim()
    const dark = document.documentElement.dataset.theme === 'dark'
    colors = { ink: color('--color-on-surface-primary'), line: color('--color-border-primary-pressed') }
    const palette: Palette = { color, shadow: dark ? 'rgb(0 0 0 / 0.45)' : 'rgb(28 52 110 / 0.16)' }
    storyTiles.forEach((tile, i) => {
      makeSprite(tile, palette).then((sprite) => {
        if (alive && sprite) sprites[i] = sprite
      })
    })
  }
  lifeStages.forEach((life, i) => {
    makeFigure(life.image).then((figure) => {
      figures[i] = figure
    })
  })

  const tileIndexes = (kind: string) => storyTiles.flatMap((tile, i) => (tile.kind === kind ? [i] : []))
  const agencyTiles = tileIndexes('agency')
  const categoryTiles = tileIndexes('category')

  /** Cloud order: kinds mixed (a stride that visits every tile once), far tiles first. */
  const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a)
  let stride = agencyTiles.length
  while (gcd(stride, storyTiles.length) > 1) stride++
  const cloud = storyTiles
    .map((_, i) => {
      const tile = (i * stride) % storyTiles.length
      // State emblems and logos stay upright and in focus
      const official = storyTiles[tile].kind === 'agency'
      return { tile, slot: i, official, depth: official ? 0.7 + noise(i, 1) * 0.4 : 0.45 + noise(i, 1) * 1.05 }
    })
    .sort((a, b) => a.depth - b.depth)

  /** 32 seats on three rings; our 17 logos are spread evenly, the other seats are dots. */
  const seats = (() => {
    let n = 0
    let logo = 0
    return RINGS.flatMap((count, ring) =>
      Array.from({ length: count }, (_, slot) => {
        const index = n++
        const hasLogo = Math.floor(((index + 1) * agencyTiles.length) / agencyTotal) > Math.floor((index * agencyTiles.length) / agencyTotal)
        return { index, ring, angle: (slot / count) * TAU + ring * 0.7, tile: hasLogo ? agencyTiles[logo++] : -1 }
      }),
    )
  })()

  function drawTile(index: number, x: number, y: number, size: number, rotation: number, alpha: number, soft: number, now: number) {
    const sprite = sprites[index]
    if (!sprite || alpha <= 0.01 || size < 1) return
    const full = size * SPRITE_RATIO
    if (x < -full || x > W + full || y < -full || y > H + full) return
    const a = alpha * clamp((now - sprite.loadedAt) / 450)
    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(rotation)
    if (soft < 1) {
      ctx.globalAlpha = a
      ctx.drawImage(sprite.sharp, -full / 2, -full / 2, full, full)
    }
    if (soft > 0) {
      ctx.globalAlpha = a * soft
      ctx.drawImage(sprite.soft, -full / 2, -full / 2, full, full)
    }
    ctx.restore()
  }

  /* ── Scenes on the canvas ────────────────────────────── */

  const pointer = { x: 0, y: 0, tx: 0, ty: 0 }

  function drawCloud(T: number, enter: number, now: number) {
    const opening = T < 2
    const onSky = T >= finale.exhale
    const zoom = opening
      ? Math.pow(range(T, 0.02, 1.2), 1.5) * 2
      : onSky
        ? 0
        : 1.7 * (1 - out(range(T, finale.tiles, finale.centre + 0.05)))
    const alpha = opening ? 1 - range(T, 0.75, 1.1) : range(T, finale.tiles, finale.tiles + 0.2)
    if (alpha <= 0) return
    const base = wide ? clamp(W * 0.06, 60, 96) : 54
    const limit = wide ? cloud.length : 34

    for (const { tile, slot, depth, official } of cloud) {
      if (slot >= limit) continue
      const angle = slot * 2.39996 + 0.6
      const reach = 0.62 + 0.62 * Math.sqrt((slot + 0.5) / limit)
      let dx = Math.cos(angle) * reach * W * 0.5
      let dy = Math.sin(angle) * reach * H * 0.5
      // Keep the band with the title clear
      const band = H * (wide ? 0.21 : 0.25)
      if (Math.abs(dx) < W * (wide ? 0.42 : 1) && Math.abs(dy) < band) dy = (dy < 0 ? -1 : 1) * (band + noise(slot, 5) * H * 0.12)
      // … and the scroll hint at the bottom
      if (opening && dy > H * 0.3 && Math.abs(dx) < W * 0.13) dx += (dx < 0 ? -1 : 1) * W * 0.13

      const spread = 1 + zoom * depth * 1.5
      let x = W / 2 + dx * spread + Math.sin(now * 0.0004 + slot) * 9 * depth - pointer.x * 30 * depth
      let y = H / 2 + dy * spread + Math.cos(now * 0.0005 + slot * 1.7) * 9 * depth - pointer.y * 20 * depth
      let size = base * depth * (1 + zoom * 0.7 * depth)
      if (opening && enter < 1) {
        const from = 0.34 + noise(slot, 3) * 0.2
        const k = outBack(range(enter, from, from + 0.42))
        if (k <= 0) continue
        x = mix(logoDot.x, x, k)
        y = mix(logoDot.y, y, k)
        size *= Math.max(0, k)
      } else if (!opening) {
        // Breathed in by the dot, then let out again over the sky
        const delay = noise(slot, 3) * 0.12
        const k = onSky
          ? outBack(range(T, finale.exhale + delay, finale.exhale + delay + 0.26))
          : 1 - Math.pow(range(T, finale.centre + delay, finale.inhaled - 0.1 + delay * 0.8), 2.2)
        if (k <= 0) continue
        x = mix(W / 2, x, k)
        y = mix(H / 2, y, k)
        size *= k
      }
      const rotation = official ? 0 : (noise(slot, 2) - 0.5) * 0.5 + Math.sin(now * 0.0003 + slot) * 0.05
      const soft = Math.max(range(depth, 1.15, 1.35), range(-depth, -0.66, -0.52), range(zoom * depth, 0.5, 1.2))
      drawTile(tile, x, y, size, rotation, alpha * (depth < 0.7 ? 0.75 : 1), soft, now)
    }
  }

  function drawTrail(T: number) {
    const start = stops.start
    if (T < start || T > stops.gather[1]) return
    // The knot of trips is wound up into the centre when everything gathers
    const tail = mix(start, stops.gather[1], smooth(range(T, stops.gather[0], stops.gather[1])))
    ctx.save()
    ctx.beginPath()
    for (let t = tail; t < T; t += 0.008) {
      const p = dotAt(t)
      if (t === tail) ctx.moveTo(p.x, p.y)
      else ctx.lineTo(p.x, p.y)
    }
    const head = dotAt(T)
    ctx.lineTo(head.x, head.y)
    ctx.setLineDash([2, 9])
    ctx.lineCap = 'round'
    ctx.lineWidth = wide ? 3 : 2.5
    ctx.strokeStyle = `rgb(${BRAND.join(' ')} / 0.55)`
    ctx.stroke()
    ctx.restore()
  }

  function seatPose(seat: (typeof seats)[number], T: number, now: number) {
    const direction = seat.ring % 2 ? -1 : 1
    const angle = seat.angle + direction * ((T - disc.in) * (1.1 - seat.ring * 0.22) + now * 0.00007)
    const rx = (wide ? [0.265, 0.36, 0.46] : [0.36, 0.5, 0.66])[seat.ring] * W
    const ry = (wide ? [0.215, 0.275, 0.345] : [0.2, 0.265, 0.33])[seat.ring] * H
    const tilt = wide ? -0.07 : -0.16
    const x = Math.cos(angle) * rx
    const y = Math.sin(angle) * ry
    const depth = (Math.sin(angle) + 1) / 2
    return {
      x: hub.x + x * Math.cos(tilt) - y * Math.sin(tilt) - pointer.x * 14 * (depth + 0.3),
      y: hub.y + x * Math.sin(tilt) + y * Math.cos(tilt) - pointer.y * 10 * (depth + 0.3),
      depth,
    }
  }

  function drawOrbits(T: number, now: number, front: boolean) {
    if (T < stops.gather[0] || T > disc.openDial[1] + 0.2) return
    const tileSize = wide ? clamp(H * 0.088, 56, 84) : 46

    if (!front) {
      const open = inOut(range(T, 2.5, 2.95)) * (1 - range(T, 3.75, 3.95))
      RINGS.forEach((_, ring) => {
        ctx.save()
        ctx.globalAlpha = open * 0.8
        ctx.strokeStyle = colors.line
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.ellipse(
          hub.x,
          hub.y,
          (wide ? [0.265, 0.36, 0.46] : [0.36, 0.5, 0.66])[ring] * W * open,
          (wide ? [0.215, 0.275, 0.345] : [0.2, 0.265, 0.33])[ring] * H * open,
          wide ? -0.07 : -0.16,
          0,
          TAU,
        )
        ctx.stroke()
        ctx.restore()
      })
    }

    for (const seat of seats) {
      const pose = seatPose(seat, T, now)
      if (pose.depth > 0.5 !== front) continue
      const delay = noise(seat.index, 4) * 0.22
      const arrive = inOut(range(T, 2.38 + delay, 2.85 + delay))
      const leave = inOut(range(T, 3.72 + delay * 0.4, 3.98 + delay * 0.4))
      if (arrive <= 0 || leave >= 1) continue
      // Arrive from outside the screen on a curve
      const away = seat.angle - (1 - arrive) * 1.4
      const x = mix(mix(W / 2 + Math.cos(away) * W * 0.8, pose.x, arrive), hub.x, leave)
      const y = mix(mix(H / 2 + Math.sin(away) * H * 0.8, pose.y, arrive), hub.y, leave)
      const scale = mix(0.62, 1.08, pose.depth) * (1 - leave)
      const alpha = mix(0.55, 1, pose.depth) * range(arrive, 0, 0.3)
      if (seat.tile >= 0) {
        drawTile(seat.tile, x, y, tileSize * scale, 0, alpha, range(-pose.depth, -0.22, -0.05), now)
      } else {
        ctx.globalAlpha = alpha
        ctx.fillStyle = `rgb(${BRAND.join(' ')})`
        ctx.beginPath()
        ctx.arc(x, y, (wide ? 5.5 : 4) * scale, 0, TAU)
        ctx.fill()
        ctx.globalAlpha = 1
      }
    }
  }

  function drawDial(T: number, value: number, now: number) {
    const open = out(range(T, disc.openDial[0] + 0.12, disc.openDial[1] + 0.15))
    const close = inOut(range(T, disc.out - 0.05, disc.out + 0.2))
    if (open <= 0 || close >= 1) return
    const head = (value / serviceTotal) * TICKS
    const r0 = rDial + (wide ? 22 : 13)
    const length = wide ? 13 : 8

    ctx.save()
    ctx.translate(hub.x, hub.y)
    ctx.lineCap = 'round'
    ctx.lineWidth = wide ? 2 : 1.5
    for (let i = 0; i < TICKS; i++) {
      const angle = (i / TICKS) * TAU - Math.PI / 2
      const near = Math.exp(-((i - head) ** 2) / 9) * (value < serviceTotal ? 1 : 0)
      const from = (r0 + close * W * 0.5) * mix(0.9, 1, open)
      const to = from + length + near * (wide ? 14 : 8)
      const on = i < head
      ctx.globalAlpha = open * (1 - close) * (on ? 1 : 0.28)
      ctx.strokeStyle = on ? `rgb(${BRAND.join(' ')})` : colors.ink
      ctx.beginPath()
      ctx.moveTo(Math.cos(angle) * from, Math.sin(angle) * from)
      ctx.lineTo(Math.cos(angle) * to, Math.sin(angle) * to)
      ctx.stroke()
    }
    ctx.restore()

    const size = wide ? clamp(H * 0.084, 54, 80) : 42
    const radius = r0 + length + (wide ? 26 : 12) + size / 2
    categoryTiles.forEach((tile, i) => {
      const k = outBack(range(T, 3.96 + i * 0.016, 4.3 + i * 0.016))
      const angle = (i / categoryTiles.length) * TAU - Math.PI / 2 + (T - 4) * 0.6 + now * 0.00005
      const reach = radius * k * (1 + close * 1.6)
      drawTile(
        tile,
        hub.x + Math.cos(angle) * reach - pointer.x * 8,
        hub.y + Math.sin(angle) * reach - pointer.y * 8,
        size * Math.max(0, k),
        Math.sin(now * 0.0006 + i) * 0.04,
        1 - close,
        0,
        now,
      )
    })
  }

  function drawDot(T: number, enter: number) {
    const dot = dotAt(T)
    let { x, y, r } = dot

    if (T < 0.12 && enter < 1) {
      const fall = range(enter, 0.12, 0.6)
      if (fall <= 0) return
      y = mix(-r * 2, y, bounce(fall))
    }

    // Three "typing…" dots: the dot splits and merges back
    const typing = range(T, chat.typing - 0.04, chat.typing + 0.06) * (1 - range(T, chat.typingEnd - 0.06, chat.typingEnd + 0.03))
    if (typing > 0) {
      const now = performance.now()
      for (const side of [-1, 0, 1]) {
        const lift = Math.max(0, Math.sin(now * 0.007 - side * 0.9)) * 6 * typing
        ctx.globalAlpha = side === 0 ? 1 : typing
        ctx.fillStyle = `rgb(${BRAND.join(' ')})`
        ctx.beginPath()
        ctx.arc(x + side * 16 * typing, y - lift, r, 0, TAU)
        ctx.fill()
      }
      ctx.globalAlpha = 1
      return
    }

    // Small and fast: stretch along the way
    let stretch = 0
    let angle = 0
    if (r < 60) {
      const before = dotAt(T - 0.012)
      const after = dotAt(T + 0.012)
      const vx = after.x - before.x
      const vy = after.y - before.y
      stretch = clamp(Math.hypot(vx, vy) / (r * 9), 0, 0.4) * clamp(Math.abs(speed) * 1.2)
      angle = Math.atan2(vy, vx)
    }

    const size = range(r, 30, rDisc * 0.9)
    const sky = range(T, finale.inhaled, finale.burst)
    const top = mix(Math.max(y - r, -H * 0.1), 0, sky)
    const bottom = mix(Math.min(y + r, y - r + H * 0.75), H, sky)
    const fill = ctx.createLinearGradient(0, top, 0, bottom)
    const layer = (i: number, a: Rgb, b: Rgb) => {
      const c = [0, 1, 2].map((j) => mix(a[j], b[j], size)) as Rgb
      return mixColor(c, SKY[i], sky)
    }
    fill.addColorStop(0, layer(0, BRAND, LIGHT))
    fill.addColorStop(0.55, layer(1, BRAND, [27, 99, 232]))
    fill.addColorStop(1, layer(2, BRAND, DEEP))

    ctx.save()
    ctx.translate(x, y)
    ctx.rotate(angle)
    ctx.scale(1 + stretch, 1 - stretch * 0.5)
    ctx.rotate(-angle)
    ctx.translate(-x, -y)
    if (r > 24 && r <= rDial * 1.3) {
      ctx.shadowColor = 'rgb(27 99 237 / 0.32)'
      ctx.shadowBlur = r * 0.5 * dpr
      ctx.shadowOffsetY = r * 0.16 * dpr
    }
    ctx.fillStyle = fill
    ctx.beginPath()
    ctx.arc(x, y, r, 0, TAU)
    ctx.fill()
    ctx.restore()
  }

  function drawPlanet(T: number, position: number, now: number) {
    const shown = range(T, planet.in - 0.12, planet.in + 0.1) * (1 - range(T, planet.out - 0.1, planet.out + 0.08))
    if (shown <= 0) return
    const cy = horizon + rPlanet
    const spacing = (wide ? W * 0.35 : W * 0.66) / rPlanet
    const size = Math.min(H * 0.34, W * 0.6, 340)

    // A ruler of years turns with the planet: one tick is one year
    ctx.save()
    ctx.translate(W / 2, cy)
    ctx.strokeStyle = '#ffffff'
    ctx.lineCap = 'round'
    ctx.lineWidth = wide ? 2 : 1.5
    for (let i = 0; i < lifeStages.length - 1; i++) {
      const years = lifeStages[i + 1].age - lifeStages[i].age
      for (let year = 0; year <= years; year++) {
        const angle = (i + year / years - position) * spacing
        if (Math.abs(Math.sin(angle)) * rPlanet > W / 2 + 10 || (year === years && i < lifeStages.length - 2)) continue
        const major = year === 0 || year === years
        const from = rPlanet - 12
        ctx.globalAlpha = shown * (major ? 0.95 : 0.45)
        ctx.beginPath()
        ctx.moveTo(Math.sin(angle) * from, -Math.cos(angle) * from)
        ctx.lineTo(Math.sin(angle) * (from - (major ? 18 : 9)), -Math.cos(angle) * (from - (major ? 18 : 9)))
        ctx.stroke()
      }
    }
    ctx.restore()

    const step = position - Math.floor(position)
    lifeStages.forEach((_, i) => {
      const figure = figures[i]
      const away = i - position
      if (!figure || Math.abs(away) > 2.4) return
      const near = 1 - Math.min(1, Math.abs(away))
      const angle = away * spacing
      const grow = outBack(clamp(range(T, planet.in - 0.1 + Math.abs(away) * 0.06, planet.in + 0.2 + Math.abs(away) * 0.06)))
      const shrink = inOut(range(T, planet.out - 0.12, planet.out + 0.05))
      const s = size * mix(0.42, 1, smooth(near)) * Math.max(0, grow) * (1 - shrink)
      const hop = Math.sin(step * Math.PI) * size * 0.1
      const breathe = Math.sin(now * 0.0016 + i) * 0.012
      ctx.save()
      ctx.translate(W / 2, cy)
      ctx.rotate(angle)
      ctx.translate(0, -rPlanet)
      ctx.globalAlpha = mix(0.55, 1, near) * shown
      // Contact shadow on the planet
      const shade = ctx.createRadialGradient(0, 0, 0, 0, 0, s * 0.42)
      shade.addColorStop(0, `rgb(6 34 110 / ${0.42 - (hop / size) * 2})`)
      shade.addColorStop(1, 'rgb(6 34 110 / 0)')
      ctx.save()
      ctx.beginPath()
      ctx.arc(0, rPlanet, rPlanet, -Math.PI * 0.75, -Math.PI * 0.25)
      ctx.clip()
      ctx.scale(1, 0.16)
      ctx.fillStyle = shade
      ctx.fillRect(-s, -s, s * 2, s * 2)
      ctx.restore()
      ctx.translate(0, -hop + s * 0.015)
      ctx.rotate(Math.sin(step * TAU) * 0.05)
      ctx.scale(1 - breathe, 1 + breathe)
      ctx.drawImage(figure.image, -s / 2, -s * figure.foot, s, s)
      ctx.restore()
    })
  }

  /* ── HTML ────────────────────────────────────────────── */

  const set = (el: HTMLElement, opacity: number, transform?: string) => {
    el.style.opacity = opacity.toFixed(3)
    if (transform !== undefined) el.style.transform = transform
  }

  function moveText(T: number, enter: number) {
    introParts.forEach((el, i) => {
      const k = out(range(enter, 0.04 + i * 0.1, 0.42 + i * 0.1))
      const leave = smooth(range(T, 0.28 + i * 0.03, 0.72 + i * 0.03))
      set(el, k * (1 - leave), `translate3d(0, ${(1 - k) * 60 - leave * H * 0.14}px, 0)`)
    })
    set(hint, range(enter, 0.8, 1) * (1 - range(T, 0.02, 0.2)))

    for (const block of blocks) {
      const live = T > block.from && T < block.to
      if (!live) {
        if (block.shown) block.parts.forEach((part) => set(part, 0))
        block.shown = false
        continue
      }
      block.shown = true
      const leave = smooth(range(T, block.to - 0.18, block.to))
      const stagger = Math.min(0.035, 0.26 / block.parts.length)
      block.parts.forEach((part, i) => {
        const k = out(range(T, block.from + i * stagger, block.from + i * stagger + 0.2))
        set(part, k * (1 - leave), `translate3d(0, ${((1 - k) * 0.55 - leave * 0.4).toFixed(3)}em, 0)`)
      })
    }
  }

  function moveStops(T: number) {
    const inside = T > 0.7 && T < stops.gather[1] + 0.1
    stopEls.forEach((el, i) => {
      if (!inside) return set(el, 0)
      const appear = outBack(range(T, 0.78 + i * 0.05, 1.02 + i * 0.05))
      const gather = inOut(range(T, stops.gather[0] + i * 0.015, stops.gather[1] - 0.06 + i * 0.01))
      const hit = T - (stops.start + i * stops.step)
      const press = hit > 0 && hit < 0.3 ? Math.sin(range(hit, 0, 0.3) * TAU) * (1 - hit / 0.3) : 0
      const x = (hub.x - stopBoxes[i].x) * gather
      const y = (hub.y - stopBoxes[i].y) * gather + press * 12
      set(
        el,
        clamp(appear) * (1 - range(gather, 0.75, 1)),
        `translate(-50%, -50%) translate3d(${x}px, ${y}px, 0) rotate(${oldStops[i].tilt * (1 - gather) + press * 3}deg) scale(${Math.max(0, appear) * (1 - gather * 0.9)})`,
      )
    })
  }

  let lastValue = -1
  function moveCounters(T: number, value: number) {
    const swap = disc.openDial[0] + 0.08
    const scale = T > stops.gather[0] && T < planet.in ? Math.min(1.2, dotAt(T).r / rDial) : 1
    const open = range(T, disc.in - 0.06, disc.in + 0.12) * (1 - range(T, disc.out - 0.06, disc.out + 0.06))
    figureEls.forEach(({ el, number, label }, i) => {
      const mine = i === 0 ? T < swap : T >= swap
      set(el, open, `translate(-50%, -50%) scale(${scale.toFixed(4)})`)
      set(number, mine ? 1 : 0)
      set(label, i === 0 ? 1 - range(T, swap - 0.1, swap) : range(T, swap, swap + 0.1))
    })
    if (value !== lastValue) {
      figureEls[0].number.textContent = String(Math.min(value, agencyTotal))
      figureEls[1].number.textContent = value >= serviceTotal ? `${serviceTotal}+` : String(value)
      lastValue = value
    }
  }

  let lastAge = -1
  function moveLife(T: number, position: number) {
    const shown = range(T, planet.in, planet.in + 0.15) * (1 - range(T, planet.out - 0.14, planet.out))
    set(ageEl, shown)
    stageEls.forEach((el, i) => {
      const away = i - position
      set(el, shown * clamp(1 - Math.abs(away) * 2.4), `translate3d(${away * Math.min(W * 0.3, 320)}px, 0, 0) rotate(${away * 6}deg)`)
    })
    const i = Math.min(Math.floor(position), lifeStages.length - 2)
    const age = Math.round(mix(lifeStages[i].age, lifeStages[i + 1].age, position - i))
    if (age !== lastAge) ageNumber.textContent = String((lastAge = age))
  }

  function moveActions(T: number) {
    const shown = range(T, 9.25, 9.45) * (1 - range(T, 11.35, 11.52))
    if (shown <= 0) {
      ;[...verbEls, ...cardEls].forEach((el) => set(el, 0))
      return
    }
    let position = 0
    for (let i = 1; i < verbEls.length; i++) {
      const t = verbs.start + i * verbs.step
      position += inOut(range(T, t - 0.16, t))
    }
    verbEls.forEach((el, i) => {
      const k = out(range(T, 9.2 + i * 0.05, 9.42 + i * 0.05))
      const active = 1 - clamp(Math.abs(i - position))
      set(el, k * shown * mix(0.2, 1, active), `translate3d(0, ${(1 - k) * 40}px, 0)`)
    })
    cardEls.forEach((el, i) => {
      const away = i - position
      const t = verbs.start + i * verbs.step
      set(
        el,
        shown * clamp(1 - Math.abs(away) * 1.5),
        `perspective(1200px) translate3d(0, ${away * 90}px, ${-Math.abs(away) * 160}px) rotateX(${away * -24}deg)`,
      )
      el.style.setProperty('--p', range(T, t - 0.04, t + verbs.step - 0.22).toFixed(3))
    })
  }

  function moveGone(T: number) {
    const leave = smooth(range(T, strikeEnd - 0.02, strikeEnd + 0.2))
    goneEls.forEach((el, i) => {
      const k = out(range(T, 11.55 + i * 0.06, 11.8 + i * 0.06))
      const from = strike.start + i * strike.step
      const struck = inOut(range(T, from, from + strike.draw))
      const dim = range(T, from + strike.draw * 0.6, from + strike.draw + 0.1)
      set(el, k * mix(1, 0.3, dim) * (1 - leave), `translate3d(0, ${(1 - k) * 50 - leave * 30}px, 0)`)
      strikeEls[i].style.transform = `scaleX(${struck.toFixed(4)})`
    })
  }

  function moveChat(T: number) {
    const leave = smooth(range(T, chat.out - 0.04, chat.out + 0.12))
    const pop = (from: number, length = 0.16) => outBack(range(T, from, from + length))
    const question = pop(chat.question)
    set(questionEl, clamp(question * 1.4) * (1 - leave), `translate3d(0, ${-leave * 30}px, 0) scale(${mix(0.7, 1, question)})`)
    const typing = pop(chat.typing - 0.12, 0.14)
    set(typingEl, clamp(typing * 1.4) * (1 - range(T, chat.typingEnd, chat.typingEnd + 0.08)), `scale(${mix(0.6, 1, typing)})`)
    const answer = pop(chat.typingEnd + 0.02, 0.2)
    set(answerEl, clamp(answer * 1.4) * (1 - leave), `translate3d(0, ${-leave * 30}px, 0) scale(${mix(0.8, 1, answer)})`)
    set(avatarIcon, range(T, chat.avatar - 0.04, chat.avatar + 0.06) * (1 - range(T, chat.out - 0.02, chat.out + 0.06)))
  }

  function moveExit(T: number) {
    const k = inOut(range(T, finale.exit[0], finale.exit[1]))
    exit.toggleAttribute('data-final', k > 0.45)
    signIn.toggleAttribute('data-shown', k > 0.75)
    if (k <= 0) {
      exit.style.translate = ''
      return
    }
    const x = (exitGoal.x - exitHome.x - exit.offsetWidth / 2) * k
    const y = (exitGoal.y - exitHome.y) * k - Math.sin(k * Math.PI) * H * 0.05
    // Not `transform`: the hover `scale` would multiply the distance and push the pill off its place
    exit.style.translate = `${x}px ${y}px`
  }

  /* ── Loop ────────────────────────────────────────────── */

  let frame = 0
  let last = 0
  let born = 0
  let time = scroller.scrollTop / Math.max(1, stage.clientHeight)
  let speed = 0

  function render(now: number) {
    frame = requestAnimationFrame(render)
    if (!W || !H) return // not laid out yet (hidden window)
    if (!born) born = now
    const dt = Math.min(0.05, (now - (last || now)) / 1000)
    last = now

    const target = scroller.scrollTop / H
    const before = time
    time += (target - time) * (1 - Math.exp(-dt * 8))
    if (Math.abs(target - time) < 0.0003) time = target
    speed = dt > 0 ? (time - before) / dt : 0
    const T = time
    const enter = clamp((now - born - 220) / 1900)

    pointer.x += (pointer.tx - pointer.x) * (1 - Math.exp(-dt * 5))
    pointer.y += (pointer.ty - pointer.y) * (1 - Math.exp(-dt * 5))

    const value =
      T < disc.openDial[0]
        ? Math.round(agencyTotal * smooth(range(T, disc.in, disc.in + 0.4)))
        : Math.round(mix(agencyTotal, serviceTotal, inOut(range(T, disc.count[0], disc.count[1]))))
    // Roll from stage to stage, resting on each
    const roll = range(T, planet.roll[0], planet.roll[1]) * (lifeStages.length - 1)
    const position = Math.floor(roll) + smooth(range(roll % 1, 0.2, 0.8))

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, W, H)
    if (T < 1.2 || (T > finale.tiles && T < finale.exhale)) drawCloud(T, enter, now)
    drawTrail(T)
    drawOrbits(T, now, false)
    drawDial(T, value, now)
    drawDot(T, enter)
    if (T >= finale.exhale) drawCloud(T, enter, now)
    drawOrbits(T, now, true)
    drawPlanet(T, position, now)

    moveText(T, enter)
    moveStops(T)
    moveCounters(T, value)
    moveLife(T, position)
    moveActions(T)
    moveGone(T)
    moveChat(T)
    moveExit(T)
  }

  const onPointer = (event: PointerEvent) => {
    if (event.pointerType !== 'mouse') return
    pointer.tx = (event.clientX / W) * 2 - 1
    pointer.ty = (event.clientY / H) * 2 - 1
  }

  measure()
  paintArt()
  const resize = new ResizeObserver(measure)
  resize.observe(stage)
  const theme = new MutationObserver(paintArt)
  theme.observe(document.documentElement, { attributeFilter: ['data-theme'] })
  window.addEventListener('pointermove', onPointer, { passive: true })
  frame = requestAnimationFrame(render)

  return () => {
    alive = false
    cancelAnimationFrame(frame)
    resize.disconnect()
    theme.disconnect()
    window.removeEventListener('pointermove', onPointer)
  }
}

import type { CSSProperties } from 'react'
import type { IllustrationLayer } from '../../data/home'
import type { StoryTile } from '../../data/aboutStory'

/*
 * Tiles are painted once into small canvases (plate, crop, shadow), with a soft out-of-focus copy for
 * tiles that are very near or far. Drawing a frame is then only a few dozen `drawImage` calls.
 */

const INNER = 208 // tile size inside the sprite, px
const PAD = 44 // room for the shadow
export const SPRITE = INNER + 2 * PAD
/** Sprite size relative to the tile's visible size. */
export const SPRITE_RATIO = SPRITE / INNER

export type Sprite = { sharp: HTMLCanvasElement; soft: HTMLCanvasElement; loadedAt: number }

const images = new Map<string, Promise<HTMLImageElement | null>>()

/** Loads and decodes an image once; a missing image resolves to null, and its tile is simply not drawn. */
export function loadImage(src: string) {
  let promise = images.get(src)
  if (!promise) {
    promise = (async () => {
      const image = new Image()
      image.src = src
      try {
        await image.decode()
        return image
      } catch {
        return null
      }
    })()
    images.set(src, promise)
  }
  return promise
}

const canvasOf = (size: number) => {
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  return canvas
}

const percent = (value: unknown) => (typeof value === 'number' ? value : parseFloat(String(value ?? 0)) / 100)

/** CSS `inset` shorthand in % → [top, right, bottom, left] as fractions. */
function insetOf(box: string | undefined) {
  const p = (box ?? '0').split(/\s+/).map(percent)
  return [p[0], p[1] ?? p[0], p[2] ?? p[0], p[3] ?? p[1] ?? p[0]]
}

/** Paints one Figma image transform (see `IllustrationLayer`) into a `size` square at the origin. */
function drawLayer(ctx: CanvasRenderingContext2D, image: HTMLImageElement, layer: IllustrationLayer, size: number) {
  const [top, right, bottom, left] = insetOf(layer.box)
  const bx = left * size
  const by = top * size
  const bw = (1 - left - right) * size
  const bh = (1 - top - bottom) * size
  const css = layer.img as CSSProperties
  const x = bx + percent(css.left ?? css.inset) * bw
  const y = by + percent(css.top ?? css.inset) * bh
  const w = percent(css.width) * bw
  const h = percent(css.height) * bh

  ctx.save()
  ctx.beginPath()
  ctx.rect(bx, by, bw, bh)
  ctx.clip()
  if (css.objectFit === 'cover' || css.objectFit === 'contain') {
    const fit = css.objectFit === 'cover' ? Math.max : Math.min
    const scale = fit(w / image.naturalWidth, h / image.naturalHeight)
    const iw = image.naturalWidth * scale
    const ih = image.naturalHeight * scale
    // Photos are portraits: keep the faces (upper part) in the square
    const focus = css.objectFit === 'cover' && ih > h ? 0.25 : 0.5
    ctx.drawImage(image, x + (w - iw) / 2, y + (h - ih) * focus, iw, ih)
  } else {
    ctx.drawImage(image, x, y, w, h)
  }
  ctx.restore()
}

/** Cheap blur that works in every browser: shrink step by step, then let the upscale smooth it. */
function soften(source: HTMLCanvasElement) {
  let current = source
  for (const size of [148, 74, 37, 74, 148]) {
    const next = canvasOf(size)
    const ctx = next.getContext('2d')!
    ctx.imageSmoothingQuality = 'high'
    ctx.drawImage(current, 0, 0, size, size)
    current = next
  }
  return current
}

export type Palette = { color: (token: string) => string; shadow: string }

export async function makeSprite(tile: StoryTile, palette: Palette): Promise<Sprite | null> {
  const loaded = await Promise.all(tile.layers.map((layer) => loadImage(layer.src)))
  if (loaded.some((image) => !image)) return null

  const sharp = canvasOf(SPRITE)
  const ctx = sharp.getContext('2d')!
  ctx.imageSmoothingQuality = 'high'
  ctx.translate(PAD, PAD)

  if (tile.kind === 'life') {
    ctx.shadowColor = palette.shadow
    ctx.shadowBlur = 24
    ctx.shadowOffsetY = 12
    tile.layers.forEach((layer, i) => drawLayer(ctx, loaded[i]!, layer, INNER))
  } else {
    const plate = new Path2D()
    plate.roundRect(0, 0, INNER, INNER, INNER * 0.26)
    ctx.save()
    ctx.shadowColor = palette.shadow
    ctx.shadowBlur = 36
    ctx.shadowOffsetY = 14
    ctx.fillStyle = tile.tint ? palette.color(tile.tint) : palette.color('var(--color-surface-primary)')
    ctx.fill(plate)
    ctx.restore()
    ctx.clip(plate)
    const inset = tile.kind === 'agency' ? INNER * 0.06 : 0
    ctx.translate(inset, inset)
    tile.layers.forEach((layer, i) => drawLayer(ctx, loaded[i]!, layer, INNER - 2 * inset))
  }
  return { sharp, soft: soften(sharp), loadedAt: performance.now() }
}

export type Figure = { image: HTMLImageElement; /** Lowest opaque row, as a fraction of the height. */ foot: number }

/** A large transparent 3D figure and where its feet are, so it can stand on the planet. */
export async function makeFigure(src: string): Promise<Figure | null> {
  const image = await loadImage(src)
  if (!image) return null
  const size = 96
  const probe = canvasOf(size)
  const ctx = probe.getContext('2d', { willReadFrequently: true })!
  ctx.drawImage(image, 0, 0, size, size)
  const { data } = ctx.getImageData(0, 0, size, size)
  let foot = size
  scan: for (let y = size - 1; y >= 0; y--) {
    for (let x = 0; x < size; x++) {
      if (data[(y * size + x) * 4 + 3] > 120) {
        foot = y + 1
        break scan
      }
    }
  }
  return { image, foot: foot / size }
}

import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import family from '../../assets/story/life/aile-qurma.avif'
import graduation from '../../assets/story/life/ali-tehsil.avif'
import house from '../../assets/story/life/ev-alisi.avif'
import { cx } from '../../lib/cx'
import s from './AboutPill.module.css'

const HASH = '#mygov-nedir'
const loadStory = () => import('../../sections/AboutStory/AboutStory')
const AboutStory = lazy(() => loadStory().then((module) => ({ default: module.AboutStory })))

const figures = [
  { src: house, lift: '6px', turn: '-14deg', delay: '0s' },
  { src: graduation, lift: '-8px', turn: '4deg', delay: '0.05s' },
  { src: family, lift: '4px', turn: '16deg', delay: '0.1s' },
]

type Phase = 'closed' | 'open' | 'closing'
const linked = () => window.location.hash === HASH

/**
 * Floating "mygov nədir?" button (bottom left) and the story it opens. The story has its own address
 * (`#mygov-nedir`), so it can be linked to and the browser's Back button closes it; the page below keeps its place.
 *
 * A page can give the button a place of its own, an empty element with `data-about-slot` (V-6 hero): then it sits
 * there, 48 tall like the button next to it, and nothing floats.
 */
export function AboutLauncher() {
  const button = useRef<HTMLButtonElement>(null)
  const [phase, setPhase] = useState<Phase>(() => (linked() ? 'open' : 'closed'))
  const [origin, setOrigin] = useState<{ x: number; y: number } | null>(null)
  const [slot, setSlot] = useState<HTMLElement | null>(null)

  // Before the first paint, so the button never shows up floating first
  useLayoutEffect(() => setSlot(document.querySelector<HTMLElement>('[data-about-slot]')), [])

  /** The button at rest in the window, without the lean. */
  const place = useCallback(() => {
    const el = button.current!
    if (!slot) return { x: el.offsetLeft, y: el.offsetTop, width: el.offsetWidth, height: el.offsetHeight }
    return slot.getBoundingClientRect()
  }, [slot])

  /** Centre of the dot, without the lean and hover offsets. */
  const home = useCallback(() => {
    const { x, y } = place()
    return slot ? { x: x + 30, y: y + 24 } : { x: x + 28, y: y + 28 }
  }, [place, slot])

  const open = () => {
    window.history.pushState({ story: true }, '', HASH)
    setOrigin(home())
    setPhase('open')
  }

  const exit = useCallback(() => setPhase((now) => (now === 'open' ? 'closing' : now)), [])

  const closed = useCallback(() => {
    if (linked()) {
      if (window.history.state?.story) window.history.back()
      else window.history.replaceState(null, '', window.location.pathname + window.location.search)
    }
    setPhase('closed')
  }, [])

  // Browser Back / Forward
  useEffect(() => {
    const sync = () => {
      if (linked()) {
        setOrigin(home())
        setPhase('open')
      } else {
        exit()
      }
    }
    window.addEventListener('popstate', sync)
    return () => window.removeEventListener('popstate', sync)
  }, [exit, home])

  // The page below neither scrolls nor takes focus while the story is open
  useEffect(() => {
    if (phase === 'closed') return
    const app = document.getElementById('root')!
    app.inert = true
    document.documentElement.style.overflow = 'hidden'
    return () => {
      app.inert = false
      document.documentElement.style.overflow = ''
      button.current?.focus({ preventScroll: true })
    }
  }, [phase === 'closed'])

  // The dot looks at the pointer; close by, the whole pill leans towards it
  useEffect(() => {
    if (phase !== 'closed' || !window.matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return
    const follow = (event: PointerEvent) => {
      const el = button.current
      if (!el) return
      const { x, y, width, height } = place()
      const dx = event.clientX - (x + width / 2)
      const dy = event.clientY - (y + height / 2)
      const distance = Math.hypot(dx, dy) || 1
      const pull = Math.max(0, 1 - distance / 220) * 10
      el.style.setProperty('--ex', `${((dx / distance) * 4).toFixed(1)}px`)
      el.style.setProperty('--ey', `${((dy / distance) * 4).toFixed(1)}px`)
      el.style.setProperty('--mx', `${((dx / distance) * pull).toFixed(1)}px`)
      el.style.setProperty('--my', `${((dy / distance) * pull).toFixed(1)}px`)
    }
    window.addEventListener('pointermove', follow, { passive: true })
    return () => window.removeEventListener('pointermove', follow)
  }, [phase, place])

  // Phones: the floating button shrinks to the dot while scrolling down
  useEffect(() => {
    if (slot) return
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      if (Math.abs(y - last) < 8) return
      button.current?.toggleAttribute('data-compact', y > last && y > 160)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [slot])

  return (
    <>
      {createPortal(
        <button
          ref={button}
          type="button"
          aria-haspopup="dialog"
          aria-label="mygov nədir?"
          inert={phase !== 'closed'}
          onClick={open}
          onPointerEnter={loadStory}
          onFocus={loadStory}
          className={cx(s.pill, s.launcher, slot && s.inSlot)}
        >
          <span aria-hidden="true" className={s.peek}>
            {figures.map(({ src, lift, turn, delay }) => (
              <img key={src} src={src} alt="" style={{ '--lift': lift, '--turn': turn, '--delay': delay } as CSSProperties} />
            ))}
          </span>
          <span aria-hidden="true" className={s.skin}>
            <span className={s.dot} />
          </span>
          <span aria-hidden="true" className={s.eye} />
          <span className={s.text}>mygov nədir?</span>
        </button>,
        slot ?? document.body,
      )}
      {phase !== 'closed' &&
        createPortal(
          <Suspense fallback={null}>
            <AboutStory origin={origin} closing={phase === 'closing'} home={home} onExit={exit} onClosed={closed} />
          </Suspense>,
          document.body,
        )}
    </>
  )
}

import { useRef, type CSSProperties, type FocusEvent, type MouseEvent, type PointerEvent } from 'react'
import { cx } from '../../../lib/cx'
import { linkCards, pictureCards } from './arcCards'
import s from './CardArc.module.css'

/**
 * Keyboard focus can land on a card that is faded out at an end of the arc, or off a phone's screen:
 * turn the arc so that card is in the middle.
 */
function bringToFront(event: FocusEvent<HTMLElement>) {
  if (!event.target.matches(':focus-visible')) return
  const orbit = event.target.closest('li')?.getAnimations()[0]
  const timing = orbit?.effect?.getComputedTiming()
  if (typeof timing?.progress !== 'number') return // reduced motion: the arc stands still
  const shift = ((1.5 - timing.progress) % 1) * Number(timing.duration)
  for (const animation of event.currentTarget.getAnimations({ subtree: true })) {
    if (animation instanceof CSSAnimation) animation.currentTime = Number(animation.currentTime) + shift
  }
}

/** Move every orbit and fade of the arc by `ms`, keeping each one past its start so none drops out. */
function shiftArc(arc: HTMLElement, ms: number) {
  for (const animation of arc.getAnimations({ subtree: true })) {
    if (!(animation instanceof CSSAnimation)) continue
    const duration = Number(animation.effect?.getComputedTiming().duration) || 1
    let time = Number(animation.currentTime) + ms
    if (time < 0) time += Math.ceil(-time / duration) * duration
    animation.currentTime = time
  }
}

/** One card step (10.5°) per this many px of drag, at the arc's full size. */
const STEP_PX = 180
/** Pointer travel before a press counts as a drag (and its click is dropped). */
const DRAG_SLOP = 6

/**
 * Drag the arc left and right with a mouse, pen or finger. A drag pauses the turning, moves the cards
 * with the pointer and cancels the click it ends with; vertical swipes still scroll the page.
 */
function useArcDrag() {
  const drag = useRef<{ id: number; x: number; moved: boolean } | null>(null)
  const justDragged = useRef(false)

  const msPerPx = (arc: HTMLElement) => {
    const orbit = arc.querySelector('li')?.getAnimations()[0]
    const turn = Number(orbit?.effect?.getComputedTiming().duration) || 0
    const scene = arc.parentElement! // the list itself is pushed back in 3D, so its box is smaller
    const scale = scene.getBoundingClientRect().width / scene.offsetWidth || 1 // smaller scene on phones
    return turn / 11 / (STEP_PX * scale)
  }

  const onPointerDown = (event: PointerEvent<HTMLElement>) => {
    if (event.button !== 0) return
    drag.current = { id: event.pointerId, x: event.clientX, moved: false }
    justDragged.current = false
  }
  const onPointerMove = (event: PointerEvent<HTMLElement>) => {
    const state = drag.current
    if (!state || state.id !== event.pointerId) return
    const dx = event.clientX - state.x
    if (!state.moved) {
      if (Math.abs(dx) < DRAG_SLOP) return
      state.moved = true
      // Capture only now: capturing on press would send the click to the list, not the card
      event.currentTarget.setPointerCapture(event.pointerId)
      event.currentTarget.dataset.dragging = ''
    }
    state.x = event.clientX
    // Cards travel right to left as time runs, so a drag to the left moves time forward
    shiftArc(event.currentTarget, -dx * msPerPx(event.currentTarget))
  }
  const onPointerEnd = (event: PointerEvent<HTMLElement>) => {
    const state = drag.current
    if (!state || state.id !== event.pointerId) return
    justDragged.current = state.moved
    drag.current = null
    delete event.currentTarget.dataset.dragging
  }
  /** No detail pages yet: in-page links (#…) do nothing instead of scrolling down; a drag never opens a card. */
  const onClickCapture = (event: MouseEvent<HTMLElement>) => {
    const link = (event.target as HTMLElement).closest('a')
    if (justDragged.current || link?.getAttribute('href')?.startsWith('#')) event.preventDefault()
    justDragged.current = false
  }

  return { onPointerDown, onPointerMove, onPointerUp: onPointerEnd, onPointerCancel: onPointerEnd, onClickCapture }
}

type CardArcProps = {
  /** `picture` (default) — as in Figma, decoration only (V-2); `links` — every card can be opened (V-6). */
  cards?: 'picture' | 'links'
}

/**
 * Figma `3D kart qövsü`: 11 cards (172 × 188) on a cylinder — perspective 1400,
 * arc translateZ(−1050) rotateX(6°), each slot rotateY(±10.5° steps) + translateZ(1050).
 *
 * The arc turns slowly and endlessly: every card travels the same 115.5° track
 * (11 × 10.5°) from right to left and fades at the ends. `--phase` offsets each card
 * so the first frame is exactly the Figma layout. With links it stops under the pointer and on keyboard focus,
 * and can be dragged left and right.
 */
export function CardArc({ cards = 'picture' }: CardArcProps) {
  const links = cards === 'links'
  const items = links ? linkCards : pictureCards
  const dragHandlers = useArcDrag()
  return (
    <div className={cx(s.scene, links && s.links)} aria-hidden={!links || undefined}>
      <ul className={s.arc} aria-label={links ? 'Populyar xidmətlər' : undefined} onFocus={links ? bringToFront : undefined}
        {...(links ? dragHandlers : {})}
      >
        {items.map(({ angle, tone, label, content, href }, i) => {
          const card = cx(s.card, tone && s[tone])
          return (
            <li
              key={label}
              className={s.slot}
              style={{ '--angle': `${angle}deg`, '--phase': (items.length - 0.5 - i) / items.length } as CSSProperties}
            >
              {href ? (
                <a href={href} draggable={false} className={card}>
                  {content}
                </a>
              ) : (
                <div className={card}>{content}</div>
              )}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

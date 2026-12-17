import type { CSSProperties, FocusEvent } from 'react'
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
 * so the first frame is exactly the Figma layout. With links it stops under the pointer and on keyboard focus.
 */
export function CardArc({ cards = 'picture' }: CardArcProps) {
  const links = cards === 'links'
  const items = links ? linkCards : pictureCards
  return (
    <div className={cx(s.scene, links && s.links)} aria-hidden={!links || undefined}>
      <ul className={s.arc} aria-label={links ? 'Populyar xidmətlər' : undefined} onFocus={links ? bringToFront : undefined}>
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

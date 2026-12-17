import { useCallback, useEffect, useRef, useState } from 'react'
import chevronLeft from '../../../assets/cabinet/icons/chevron-left.svg'
import chevronRight from '../../../assets/icons/chevron-right.svg'
import { IconButton } from '../../../components/IconButton/IconButton'
import { promoCards } from '../../../data/cabinet'
import { cx } from '../../../lib/cx'
import s from './PromoRow.module.css'

/** card width (254) + row gap (12): one arrow click moves the row by one card. */
const STEP = 254 + 12

/** Yeniliklər — heading + ‹ › arrows, then `card / promo` (254×130) in a row that scrolls sideways; the fourth card peeks in. */
export function PromoRow() {
  const rowRef = useRef<HTMLUListElement>(null)
  const [edges, setEdges] = useState({ start: true, end: false })

  const update = useCallback(() => {
    const row = rowRef.current
    if (!row) return
    setEdges({ start: row.scrollLeft <= 1, end: row.scrollLeft + row.clientWidth >= row.scrollWidth - 1 })
  }, [])

  useEffect(() => {
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [update])

  const scroll = (dir: 1 | -1) => rowRef.current?.scrollBy({ left: dir * STEP, behavior: 'smooth' })

  return (
    <section aria-labelledby="kabinet-yenilikler" className={s.section}>
      <div className={s.header}>
        <h2 id="kabinet-yenilikler" className={s.title}>
          Yeniliklər
        </h2>
        <div className={s.arrows}>
          <IconButton icon={chevronLeft} label="Əvvəlki yeniliklər" size="small" disabled={edges.start} onClick={() => scroll(-1)} />
          <IconButton icon={chevronRight} label="Növbəti yeniliklər" size="small" disabled={edges.end} onClick={() => scroll(1)} />
        </div>
      </div>
      <ul ref={rowRef} className={s.row} onScroll={update}>
        {promoCards.map((card) => (
          <li key={card.id}>
            <a href={card.href} className={cx(s.card, s[card.color])}>
              <span className={s.text}>
                {card.lines.map((line) => (
                  <span key={line} className={s.line}>
                    {line}
                  </span>
                ))}
              </span>
              <span className={s.image} aria-hidden="true">
                <img src={card.image} alt="" className={card.imageCrop ? s.crop : s.cover} style={card.imageCrop} />
              </span>
            </a>
          </li>
        ))}
      </ul>
    </section>
  )
}

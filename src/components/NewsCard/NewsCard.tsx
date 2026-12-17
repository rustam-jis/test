import type { NewsItem } from '../../data/home'
import { cx } from '../../lib/cx'
import s from './NewsCard.module.css'

/** Kit `card / news` · vertical. */
export function NewsCard({ item, className }: { item: NewsItem; className?: string }) {
  return (
    <article className={cx(s.card, className)}>
      <a href={item.href} className={s.link}>
        <img src={item.image} alt="" className={s.image} loading="lazy" />
        <div className={s.text}>
          <time dateTime={item.isoDate} className={s.date}>
            {item.date}
          </time>
          <h3 className={s.title}>{item.title}</h3>
        </div>
      </a>
    </article>
  )
}

import type { IllustrationLayer } from '../../data/home'
import { Layer } from '../CategoryItem/CategoryItem'
import s from './PaymentCard.module.css'

type PaymentCardProps = { name: string; href: string; logo: IllustrationLayer }

/** Kit `card / payment` (7207:484): the provider's logo fills a bordered white tile. Hover: brand label. */
export function PaymentCard({ name, href, logo }: PaymentCardProps) {
  return (
    <a href={href} className={s.card}>
      <span className={s.tile}>
        <Layer {...logo} />
      </span>
      <span className={s.label}>{name}</span>
    </a>
  )
}

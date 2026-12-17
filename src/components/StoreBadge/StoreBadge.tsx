import googlePlay from '../../assets/icons/google-play.svg'
import apple from '../../assets/icons/apple.svg'
import { cx } from '../../lib/cx'
import s from './StoreBadge.module.css'

const stores = {
  'google-play': { icon: googlePlay, caption: 'GET IT ON', name: 'Google Play' },
  'app-store': { icon: apple, caption: 'Download on the', name: 'App Store' },
} as const

type StoreBadgeProps = {
  type: keyof typeof stores
  href?: string
  className?: string
}

/** Kit `store-badge`. */
export function StoreBadge({ type, href = '#', className }: StoreBadgeProps) {
  const store = stores[type]
  return (
    <a href={href} className={cx(s.badge, className)}>
      <img src={store.icon} width={24} height={24} alt="" />
      <span className={s.text}>
        <span className={s.caption}>{store.caption}</span>
        <span className={s.name}>{store.name}</span>
      </span>
    </a>
  )
}

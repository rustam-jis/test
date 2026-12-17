import { cx } from '../../lib/cx'
import { MaskIcon } from '../MaskIcon/MaskIcon'
import s from './IconBig.module.css'

/** Kit `icon_big` size=40 — a 24px icon on brand tint, 8px padding, round. */
export function IconBig({ src, className }: { src: string; className?: string }) {
  return (
    <span className={cx(s.iconBig, className)} aria-hidden="true">
      <MaskIcon src={src} size={24} />
    </span>
  )
}

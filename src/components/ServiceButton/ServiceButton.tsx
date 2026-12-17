import type { ReactNode } from 'react'
import arrowRight from '../../assets/icons/arrow-right.svg'
import { cx } from '../../lib/cx'
import { CatalogVisual } from '../CatalogVisual/CatalogVisual'
import type { CardSurface } from '../ServiceTile/ServiceTile'
import type { Visual } from '../CategoryItem/CategoryItem'
import { MaskIcon } from '../MaskIcon/MaskIcon'
import s from './ServiceButton.module.css'

type ServiceButtonProps = {
  name: string
  href: string
  /** The entry's kit art in the app-icon tile. */
  visual?: Visual
  /** Custom art in place of `visual` (e.g. the "Hamısına keç" mosaic). */
  art?: ReactNode
  /** Second line, e.g. "34 xidmət". */
  subtitle?: string
  /** Card fill, as on ServiceTile: `white` / `alpha` on the gradient, `bg` / `outline` on a white page. */
  surface?: CardSurface
  /** Trailing brand arrow — the closing "Hamısına keç" card. */
  arrow?: boolean
  /** `small` (Body/body-2-bold, up to 3 lines) for the long agency and life-event names. */
  titleSize?: 'large' | 'small'
  className?: string
}

/** Large button-style catalog card (Home V-4): rounded app-icon tile, name and a secondary line. */
export function ServiceButton({
  name,
  href,
  visual,
  art,
  subtitle,
  surface = 'white',
  arrow,
  titleSize = 'large',
  className,
}: ServiceButtonProps) {
  return (
    <a href={href} className={cx(s.button, s[surface], titleSize === 'small' && s.smallTitle, className)}>
      {art ?? (visual && <CatalogVisual visual={visual} className={s.visual} />)}
      <span className={s.text}>
        <span className={s.name}>{name}</span>
        {subtitle && <span className={s.subtitle}>{subtitle}</span>}
      </span>
      {arrow && <MaskIcon src={arrowRight} size={24} className={s.arrow} />}
    </a>
  )
}

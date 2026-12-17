import type { ReactNode } from 'react'
import arrowUpRight from '../../assets/icons/arrow-up-right.svg'
import { cx } from '../../lib/cx'
import { CatalogVisual } from '../CatalogVisual/CatalogVisual'
import type { Visual } from '../CategoryItem/CategoryItem'
import { MaskIcon } from '../MaskIcon/MaskIcon'
import s from './ServiceTile.module.css'

export type CardSurface = 'white' | 'alpha' | 'bg' | 'outline'

type ServiceTileProps = {
  name: string
  href: string
  /** The entry's kit art, drawn large in the middle of the card. */
  visual?: Visual
  /** Custom art in place of `visual` (e.g. the "Hamısı" mosaic). */
  art?: ReactNode
  description?: string
  /** Top-left chip, e.g. "34 xidmət". */
  chip?: string
  /** `small` (Heading/heading-2) balances long names such as agencies and life events. */
  titleSize?: 'large' | 'small'
  /**
   * Card fill. On the V-1 gradient: `white` for entries, `alpha` (white-alpha) for the closing "Hamısı" card.
   * On a white page (V-6): `bg` (background/primary) for entries, `outline` for "Hamısı".
   */
  surface?: CardSurface
  className?: string
}

/**
 * Large white catalog card (Home V-5), built like the V-3 life-event card: chip on top,
 * the art in the middle, title + lead and an "aç" button below.
 */
export function ServiceTile({
  name,
  href,
  visual,
  art,
  description,
  chip,
  titleSize = 'large',
  surface = 'white',
  className,
}: ServiceTileProps) {
  return (
    <a href={href} className={cx(s.tile, titleSize === 'small' && s.smallTitle, s[surface], className)}>
      {chip && <span className={s.chip}>{chip}</span>}
      <span className={s.art}>{art ?? (visual && <CatalogVisual visual={visual} bare />)}</span>
      <span className={s.bottom}>
        <span className={s.text}>
          <span className={s.name}>{name}</span>
          {description && <span className={s.description}>{description}</span>}
        </span>
        <span className={s.open} aria-hidden="true">
          <MaskIcon src={arrowUpRight} size={20} />
        </span>
      </span>
    </a>
  )
}

import type { CSSProperties } from 'react'
import { toneTints } from '../../data/home'
import { cx } from '../../lib/cx'
import { Layer, type LogoBounds, type Visual } from '../CategoryItem/CategoryItem'
import s from './CatalogVisual.module.css'

/** The fill behind a catalog entry's art: its accent tint, or surface/quaternary for logos. */
function visualTint(visual: Visual) {
  if (visual.kind === 'illustration') return visual.tint
  if (visual.kind === 'icon') return toneTints[visual.tone]
  return 'var(--color-surface-quaternary)'
}

/** Share of the logo box the visible mark fills once fitted (its longer side). */
const LOGO_FILL = 0.85

/**
 * The kit crops leave each emblem a different size in its box (DİN fills 62%, XİN 89%).
 * Scale and centre the visible part so every logo's longer side fills the same share.
 */
function fitLogo([left, top, right, bottom]: LogoBounds): CSSProperties {
  const scale = LOGO_FILL / Math.max(right - left, bottom - top)
  const dx = (0.5 - (left + right) / 2) * 100
  const dy = (0.5 - (top + bottom) / 2) * 100
  return { transform: `scale(${scale.toFixed(4)}) translate(${dx.toFixed(2)}%, ${dy.toFixed(2)}%)` }
}

type CatalogVisualProps = {
  visual: Visual
  /** Leave the tile unpainted when the parent card already carries the tint. */
  bare?: boolean
  className?: string
}

/**
 * Square art of a catalog entry at any size: kit 3D illustration, outline icon (accent colour)
 * or government logo. The parent sets `--visual-size` (and `--visual-icon` for icons) and the radius.
 */
export function CatalogVisual({ visual, bare, className }: CatalogVisualProps) {
  const style: CSSProperties = {
    background: bare ? undefined : visualTint(visual),
    color: visual.kind === 'icon' ? `var(--color-accent-${visual.tone})` : undefined,
  }

  return (
    <span className={cx(s.visual, className)} style={style} aria-hidden="true">
      {visual.kind === 'illustration' && visual.layers.map((layer) => <Layer key={layer.src} {...layer} />)}
      {visual.kind === 'icon' && (
        <span className={cx('mask-icon', s.icon)} style={{ '--icon': `url("${visual.icon}")` } as CSSProperties} />
      )}
      {visual.kind === 'logo' && (
        <span className={s.logo} style={visual.bounds && fitLogo(visual.bounds)}>
          <Layer {...visual.logo} />
        </span>
      )}
    </span>
  )
}

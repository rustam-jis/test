import type { IllustrationLayer } from '../../data/home'
import { cx } from '../../lib/cx'
import s from './IllustrationBadge.module.css'

type IllustrationBadgeProps = {
  layers: IllustrationLayer[]
  /**
   * Plate colour behind the 3D layers. Default: surface/secondary.
   * Pass a category tint (`.illustration / categories`), or `none` for kit avatar type=illustration with a dialog image.
   */
  background?: string
  className?: string
}

/** 40px round plate holding 3D illustration layers, cropped exactly as in Figma (kit avatar type=illustration). */
export function IllustrationBadge({ layers, background, className }: IllustrationBadgeProps) {
  return (
    <span className={cx(s.badge, className)} style={background ? { background } : undefined} aria-hidden="true">
      {layers.map(({ src, box, img }) => (
        <span key={src} className={s.layer} style={{ inset: box ?? 0 }}>
          <img src={src} alt="" className={s.image} style={img} />
        </span>
      ))}
    </span>
  )
}

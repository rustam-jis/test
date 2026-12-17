import type { CSSProperties } from 'react'
import { toneTints, type IllustrationLayer, type Tone } from '../../data/home'
import { cx } from '../../lib/cx'
import { MaskIcon } from '../MaskIcon/MaskIcon'
import s from './CategoryItem.module.css'

/** Visible part of a logo inside its box, as fractions: [left, top, right, bottom]. */
export type LogoBounds = readonly [number, number, number, number]

export type Visual =
  /** style=3d — 3D illustration layers on an accent tint. */
  | { kind: 'illustration'; tint: string; layers: IllustrationLayer[] }
  /** style=outline — outline icon painted `accent/<tone>` on `accent/<tone>-tint`. */
  | { kind: 'icon'; tone: Tone; icon: string; size: 24 | 32 }
  /** style=logo — government logo on a surface/quaternary tile. */
  | { kind: 'logo'; logo: IllustrationLayer; bounds?: LogoBounds }

type CategoryItemProps = {
  name: string
  href: string
  visual: Visual
}

export function Layer({ src, box, img }: IllustrationLayer) {
  return (
    <span className={s.layer} style={{ inset: box ?? 0 }}>
      <img src={src} alt="" className={s.image} style={img} />
    </span>
  )
}

/** Kit `category / item` (style=3d | outline | logo). Hover: tile shadow + brand label. */
export function CategoryItem({ name, href, visual }: CategoryItemProps) {
  let tile: CSSProperties | undefined
  if (visual.kind === 'illustration') tile = { background: visual.tint }
  if (visual.kind === 'icon') tile = { background: toneTints[visual.tone], color: `var(--color-accent-${visual.tone})` }

  return (
    <a href={href} className={s.item}>
      <span className={cx(s.tile, visual.kind === 'logo' && s.logoTile)} style={tile}>
        {visual.kind === 'illustration' && visual.layers.map((layer) => <Layer key={layer.src} {...layer} />)}
        {visual.kind === 'icon' && <MaskIcon src={visual.icon} size={visual.size} />}
        {visual.kind === 'logo' && (
          <span className={s.logo}>
            <Layer {...visual.logo} />
          </span>
        )}
      </span>
      <span className={s.label}>{name}</span>
    </a>
  )
}

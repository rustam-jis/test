import type { CSSProperties } from 'react'
import { cx } from '../../lib/cx'
import s from './Skeleton.module.css'

type BarProps = {
  width: number | string
  height?: number
  /** Height of the line or button it stands for; the bar is centred in it. */
  line?: number
  className?: string
}

/** One grey placeholder bar. */
export function Bar({ width, height = 10, line = height, className }: BarProps) {
  return (
    <span className={cx(s.slot, className)} style={{ width, height: line } as CSSProperties}>
      <span className={s.bar} style={{ height }} />
    </span>
  )
}

type SkeletonRowsProps = {
  rows: number
  /** The 0.5px frame of the lists on the home cards. */
  framed?: boolean
  /** Two cells in a row, without the right part (Ailə). */
  grid?: boolean
  /** What the row ends and starts with: `amount` — avatar and a sum; `card` — bank card and a chevron. */
  kind?: 'amount' | 'card'
}

/** Rows of a list on their way (Figma `kabinet / skelet · sətir`): 72 high like the kit list_item, so nothing moves when the data comes. */
export function SkeletonRows({ rows, framed, grid, kind }: SkeletonRowsProps) {
  return (
    <div aria-hidden="true" className={cx(framed && s.framed, grid && s.grid)}>
      {Array.from({ length: rows }, (_, i) => (
        <div key={i} className={s.row}>
          <span className={cx(s.bar, s.avatar, kind === 'card' && s.bankCard)} />
          <span className={s.text}>
            <Bar width="min(140px, 100%)" height={12} />
            <Bar width="min(96px, 80%)" />
          </span>
          {!grid && (kind === 'card' ? <Bar width={20} height={20} /> : kind === 'amount' ? <Bar width={32} height={12} /> : <Bar width={64} height={24} />)}
        </div>
      ))}
    </div>
  )
}

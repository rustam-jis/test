import type { ReactNode } from 'react'
import { cx } from '../../lib/cx'
import s from './Lozenge.module.css'

export type LozengeType = 'positive' | 'negative' | 'warning' | 'neutral-gray' | 'neutral-white' | 'positive-solid' | 'warning-solid'

/** Kit `lozenge` — radius=circle, Caption/caption-1; color=alpha, or color=solid for the `-solid` types. */
export function Lozenge({ type, children, className }: { type: LozengeType; children: ReactNode; className?: string }) {
  return <span className={cx(s.lozenge, s[type], className)}>{children}</span>
}

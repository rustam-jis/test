import type { ReactNode } from 'react'
import { cx } from '../../lib/cx'
import s from './Chip.module.css'

/** Kit `chips` size=medium as a choice: type=white, or type=red (color=alpha). */
export function Chip({ type = 'white', selected, onClick, children }: { type?: 'white' | 'red'; selected: boolean; onClick: () => void; children: ReactNode }) {
  return (
    <button type="button" aria-pressed={selected} className={cx(s.chip, s[type])} onClick={onClick}>
      {children}
    </button>
  )
}

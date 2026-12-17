import { cx } from '../../lib/cx'
import s from './Counter.module.css'

type CounterProps = {
  value: number
  /** 18 — sidebar "say" (10px label); 16 — on an icon-button (9px label). */
  size?: 16 | 18
  /** Kit `sentiment`: negative (red, default) or warning (orange). */
  sentiment?: 'negative' | 'warning'
  className?: string
}

/** Kit `counter` — red or orange badge with a white number. Decorative: give the parent an accessible label with the count. */
export function Counter({ value, size = 18, sentiment = 'negative', className }: CounterProps) {
  return (
    <span aria-hidden="true" className={cx(s.counter, size === 16 && s.small, sentiment === 'warning' && s.warning, className)}>
      {value}
    </span>
  )
}

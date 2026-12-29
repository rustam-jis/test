import { cx } from '../../lib/cx'
import s from './Stepper.module.css'

/** Kit `stepper / compact`: "2/3", a bar and the current step's name. `current` counts from 1; one past the last step means all are done, then `doneLabel` is shown. */
export function Stepper({ steps, current, doneLabel }: { steps: string[]; current: number; doneLabel: string }) {
  const done = current > steps.length
  const number = Math.min(current, steps.length)
  const name = done ? doneLabel : steps[number - 1]
  return (
    <div
      role="progressbar"
      aria-label="Addımlar"
      aria-valuemin={1}
      aria-valuemax={steps.length}
      aria-valuenow={number}
      aria-valuetext={done ? name : `Addım ${number}/${steps.length}: ${name}`}
      className={cx(s.stepper, done && s.done)}
    >
      <div className={s.row}>
        <span className={s.count}>
          {number}/{steps.length}
        </span>
        <span className={s.bar}>
          <span className={s.fill} style={{ width: `${(number / steps.length) * 100}%` }} />
        </span>
      </div>
      <span className={s.name}>{name}</span>
    </div>
  )
}

import { Fragment } from 'react'
import check from '../../assets/cabinet/icons/check-16.svg'
import { cx } from '../../lib/cx'
import s from './Stepper.module.css'

/** Kit `stepper`: `current` counts from 1; one past the last step means all are done. On phones only the current step keeps its name. */
export function Stepper({ steps, current }: { steps: string[]; current: number }) {
  return (
    <ol className={s.stepper} aria-label="Addımlar">
      {steps.map((step, i) => {
        const number = i + 1
        const state = number < current ? 'done' : number === current ? 'active' : 'todo'
        return (
          <Fragment key={step}>
            {i > 0 && <li role="presentation" className={cx(s.line, number <= current && s.lineDone)} />}
            <li className={cx(s.step, s[state])} aria-current={state === 'active' ? 'step' : undefined}>
              <span className={s.circle} aria-hidden="true">
                {state === 'done' ? <img src={check} alt="" width={16} height={16} /> : number}
              </span>
              <span className={s.name}>
                {step}
                {state === 'done' && <span className="visually-hidden"> (tamamlanıb)</span>}
              </span>
            </li>
          </Fragment>
        )
      })}
    </ol>
  )
}

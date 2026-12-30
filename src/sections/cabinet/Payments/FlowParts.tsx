import circleCheck from '../../../assets/cabinet/icons/circle-check-20.svg'
import { Button } from '../../../components/Button/Button'
import { MaskIcon } from '../../../components/MaskIcon/MaskIcon'
import { cx } from '../../../lib/cx'
import s from './Payments.module.css'

/* Shared by the step-by-step pages: paying a provider and İş yerinə dair arayış. */

/** A finished step: what was given, and the way back to it. */
export function DoneStep({ label, value, onEdit }: { label: string; value: string; onEdit: () => void }) {
  return (
    <li className={s.doneStep}>
      <MaskIcon src={circleCheck} size={20} className={s.doneMark} />
      <span className={s.methodText}>
        <span className={s.methodNote}>{label}</span>
        <span className={s.doneValue}>{value}</span>
      </span>
      <Button variant="secondary" size="small" onClick={onEdit}>
        Dəyiş<span className="visually-hidden">: {label}</span>
      </Button>
    </li>
  )
}

/** Label on the left, value on the right. */
export function Facts({ facts, className }: { facts: [string, string][]; className?: string }) {
  return (
    <dl className={cx(s.facts, className)}>
      {facts.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  )
}

import { useId, type InputHTMLAttributes } from 'react'
import { cx } from '../../lib/cx'
import s from './TextField.module.css'

type TextFieldProps = {
  label: string
  value: string
  onChange: (value: string) => void
  /** Shown under the field; also paints its border red. */
  error?: string
} & Omit<InputHTMLAttributes<HTMLInputElement>, 'value' | 'onChange' | 'className' | 'id'>

/** Kit `input` (64 high): the label inside, above the value. */
export function TextField({ label, value, onChange, error, ...rest }: TextFieldProps) {
  const id = useId()
  return (
    <div className={s.wrap}>
      <label className={cx(s.field, error && s.invalid)}>
        <span className={s.label}>{label}</span>
        <input {...rest} className={s.input} value={value} aria-invalid={error ? true : undefined} aria-describedby={error ? id : undefined} onChange={(e) => onChange(e.target.value)} />
      </label>
      {error && (
        <p id={id} role="alert" className={s.error}>
          {error}
        </p>
      )}
    </div>
  )
}

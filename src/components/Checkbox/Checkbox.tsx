import checkboxOff from '../../assets/cabinet/icons/checkbox-off.svg'
import checkboxOn from '../../assets/cabinet/icons/checkbox-on.svg'
import { MaskIcon } from '../MaskIcon/MaskIcon'
import s from './Checkbox.module.css'

type CheckboxProps = {
  checked: boolean
  onChange: (checked: boolean) => void
  /** Accessible name. */
  label: string
}

/** Kit `checkbox` — a round 22px mark in a 32px box. */
export function Checkbox({ checked, onChange, label }: CheckboxProps) {
  return (
    <span className={s.box}>
      <input type="checkbox" className={s.input} checked={checked} aria-label={label} onChange={(e) => onChange(e.target.checked)} />
      <MaskIcon src={checked ? checkboxOn : checkboxOff} size={32} className={checked ? s.on : s.off} />
    </span>
  )
}

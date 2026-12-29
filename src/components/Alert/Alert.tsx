import type { ReactNode } from 'react'
import circleCheck from '../../assets/cabinet/icons/circle-check-20.svg'
import info from '../../assets/cabinet/icons/info-20.svg'
import { cx } from '../../lib/cx'
import { MaskIcon } from '../MaskIcon/MaskIcon'
import s from './Alert.module.css'

type AlertProps = {
  title: string
  children?: ReactNode
  /** Radius 20 instead of 16. */
  large?: boolean
  /** `positive` — green, a check icon and a bold title. */
  tone?: 'info' | 'positive'
}

/** Kit `alert`: a tinted note with an icon. */
export function Alert({ title, children, large, tone = 'info' }: AlertProps) {
  return (
    <div className={cx(s.alert, large && s.large, tone === 'positive' && s.positive)}>
      <MaskIcon src={tone === 'positive' ? circleCheck : info} size={20} className={s.icon} />
      <div className={s.text}>
        <p className={s.title}>{title}</p>
        {children && <p className={s.note}>{children}</p>}
      </div>
    </div>
  )
}

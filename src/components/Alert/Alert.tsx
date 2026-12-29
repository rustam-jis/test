import type { ReactNode } from 'react'
import info from '../../assets/cabinet/icons/info-20.svg'
import { cx } from '../../lib/cx'
import { MaskIcon } from '../MaskIcon/MaskIcon'
import s from './Alert.module.css'

/** Kit `alert` (sentiment=brand, tint): a note with an info icon. `large` — radius 20 instead of 16. */
export function Alert({ title, children, large }: { title: string; children?: ReactNode; large?: boolean }) {
  return (
    <div className={cx(s.alert, large && s.large)}>
      <MaskIcon src={info} size={20} className={s.icon} />
      <div className={s.text}>
        <p className={s.title}>{title}</p>
        {children && <p className={s.note}>{children}</p>}
      </div>
    </div>
  )
}

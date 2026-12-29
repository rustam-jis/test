import type { ReactNode } from 'react'
import { cx } from '../../lib/cx'
import { MaskIcon } from '../MaskIcon/MaskIcon'
import s from './EmptyState.module.css'

/** Nothing here yet (Figma `boş vəziyyət`): 28px icon in a grey circle, what is missing, what to do. `tall` — a page of its own. */
export function EmptyState({ icon, title, note, action, tall }: { icon: string; title: string; note: string; action?: ReactNode; tall?: boolean }) {
  return (
    <div className={cx(s.empty, tall && s.tall)}>
      <span className={s.icon}>
        <MaskIcon src={icon} size={28} />
      </span>
      <div className={s.text}>
        <p className={s.title}>{title}</p>
        <p className={s.note}>{note}</p>
      </div>
      {action}
    </div>
  )
}

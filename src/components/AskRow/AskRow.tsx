import type { ReactNode } from 'react'
import chevronRight from '../../assets/icons/chevron-right.svg'
import orb from '../../assets/icons/govai-orb-40.svg'
import { MaskIcon } from '../MaskIcon/MaskIcon'
import s from './AskRow.module.css'

/** Kit `GovAI / ask row` — a way to get help: the GovAI orb (or `icon` on a white circle), title, a line under it, chevron. */
export function AskRow({ href, icon, title, note }: { href: string; icon?: string; title: string; note: string }) {
  return (
    <a href={href} className={s.row}>
      {icon ? (
        <span className={s.icon}>
          <MaskIcon src={icon} size={24} />
        </span>
      ) : (
        <img src={orb} width={40} height={40} alt="" className={s.orb} />
      )}
      <span className={s.text}>
        <span className={s.title}>{title}</span>
        <span className={s.note}>{note}</span>
      </span>
      <MaskIcon src={chevronRight} size={20} className={s.chevron} />
    </a>
  )
}

/** The rows as one r20 block, a 1px gap between them. */
export function AskRows({ children }: { children: ReactNode }) {
  return <div className={s.rows}>{children}</div>
}

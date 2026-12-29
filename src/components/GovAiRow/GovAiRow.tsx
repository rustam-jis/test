import chevronRight from '../../assets/icons/chevron-right.svg'
import orb from '../../assets/icons/govai-orb-40.svg'
import { MaskIcon } from '../MaskIcon/MaskIcon'
import s from './GovAiRow.module.css'

/** Kit `GovAI / ask row` — a way into the GovAI chat: orb, title, a line under it, chevron. */
export function GovAiRow({ href, title, note }: { href: string; title: string; note: string }) {
  return (
    <a href={href} className={s.row}>
      <img src={orb} width={40} height={40} alt="" className={s.orb} />
      <span className={s.text}>
        <span className={s.title}>{title}</span>
        <span className={s.note}>{note}</span>
      </span>
      <MaskIcon src={chevronRight} size={20} className={s.chevron} />
    </a>
  )
}

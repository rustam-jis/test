import { SearchAi } from '../../../components/SearchAi/SearchAi'
import { cabinetSearchChips, cabinetUser } from '../../../data/cabinet'
import s from './CabinetSearch.module.css'

/** `kabinet / axtarış paneli` (Figma 501:7960) — greeting and search at the top of every cabinet page; the shortcut chips only where `chips` is on. */
export function CabinetSearch({ chips = false }: { chips?: boolean }) {
  return (
    <section aria-labelledby="kabinet-axtaris" className={s.panel}>
      <div className={s.heading}>
        <p className={s.greeting}>Salam, {cabinetUser.firstName}!</p>
        <p id="kabinet-axtaris" className={s.title}>
          Sizə necə kömək edə bilərəm?
        </p>
      </div>
      <SearchAi layout="cabinet" chips={chips ? cabinetSearchChips : []} />
    </section>
  )
}

import { cabinetNavGroups } from '../../../data/cabinet'
import { cx } from '../../../lib/cx'
import s from './ChipsNav.module.css'

/** Mobile "kabinet naviqasiyası" — kit `chips` small (brand solid = current, white alpha = rest), scrolls sideways. */
export function ChipsNav({ current }: { current: string }) {
  const items = cabinetNavGroups.flatMap((group) => group.items)
  return (
    <nav aria-label="Kabinet menyusu" className={s.nav}>
      <ul className={s.row}>
        {items.map((item) => {
          const active = item.id === current
          return (
            <li key={item.id}>
              <a href={item.href} aria-current={active ? 'page' : undefined} className={cx(s.chip, active && s.active)}>
                {item.label}
              </a>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

import { Avatar } from '../../../components/Avatar/Avatar'
import { ribbonAgencies } from '../../../data/homeV2'
import s from './AgencyRibbon.module.css'

/**
 * Figma `Qurumlar lenti` (352:8430): grey agency logos + names between white edge fades.
 * The list is drawn twice so it can scroll in a loop; the copy is hidden from assistive tech.
 */
export function AgencyRibbon() {
  return (
    <section className={s.ribbon} aria-label="mygov-da təmsil olunan qurumlar">
      <div className={s.track}>
        {[0, 1].map((copy) => (
          <ul key={copy} className={s.list} aria-hidden={copy === 1 || undefined}>
            {ribbonAgencies.map(({ name, logo }) => (
              <li key={name} className={s.item}>
                <Avatar size={32} logo={logo} grayscale className={s.avatar} />
                {name}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </section>
  )
}

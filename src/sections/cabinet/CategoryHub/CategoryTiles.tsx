import { IllustrationBadge } from '../../../components/IllustrationBadge/IllustrationBadge'
import { Lozenge } from '../../../components/Lozenge/Lozenge'
import { serviceCategories } from '../../../data/cabinetServices'
import s from './CategoryTiles.module.css'

/** Every category as a card that links to it. The id is the target of links such as `#neqliyyat` (search chips). */
export function CategoryTiles({ categories = serviceCategories }: { categories?: typeof serviceCategories }) {
  return (
    <ul className={s.grid}>
      {categories.map((category) => (
        <li key={category.id} id={category.id} className={s.item}>
          <a href={category.href} className={s.tile}>
            <IllustrationBadge layers={category.layers} background={category.tint} className={s.art} />
            <span className={s.text}>
              <span className={s.name}>{category.label}</span>
              <span className={s.status}>{category.status ?? `${category.count} xidmət`}</span>
            </span>
            {category.badge && (
              <Lozenge type="positive" className={s.badge}>
                {category.badge}
              </Lozenge>
            )}
          </a>
        </li>
      ))}
    </ul>
  )
}

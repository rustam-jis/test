import { CategoryTiles } from './CategoryTiles'
import s from './CategoryHub.module.css'

/** Xidmətlər page — every category as a card, four in a row. */
export function CategoryHub() {
  return (
    <section aria-labelledby="kabinet-kateqoriyalar" className={s.section}>
      <h1 id="kabinet-kateqoriyalar" className={s.title}>
        Xidmətlər
      </h1>
      <CategoryTiles />
    </section>
  )
}

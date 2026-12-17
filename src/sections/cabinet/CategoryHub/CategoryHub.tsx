import { useState } from 'react'
import { matches, SearchField } from '../../../components/SearchField/SearchField'
import { serviceCategories } from '../../../data/cabinetServices'
import { PageIntro } from '../PageParts/PageParts'
import { CategoryTiles } from './CategoryTiles'
import s from './CategoryHub.module.css'

/** Xidmətlər page (Figma 451:8287) — title, plain search, every category as a card, four in a row. */
export function CategoryHub() {
  const [query, setQuery] = useState('')
  const shown = serviceCategories.filter((category) => matches(query, category.label))
  return (
    <>
      <PageIntro title="Xidmətlər">
        <SearchField label="Xidmət axtar" placeholder="Xidmət axtar..." value={query} onChange={setQuery} />
      </PageIntro>
      <section aria-label="Kateqoriyalar" className={s.section}>
        {shown.length > 0 ? <CategoryTiles categories={shown} /> : <p className={s.empty}>“{query}” üzrə kateqoriya tapılmadı</p>}
      </section>
    </>
  )
}

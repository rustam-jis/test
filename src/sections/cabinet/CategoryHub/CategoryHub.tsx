import { useEffect, useRef, useState } from 'react'
import { matches, SearchField } from '../../../components/SearchField/SearchField'
import { SectionTabs } from '../../../components/Tabs/SectionTabs'
import { serviceCategories } from '../../../data/cabinetServices'
import { homeTabs, type HomeTab } from '../../../data/home'
import { cx } from '../../../lib/cx'
import { useSectionSpy } from '../../../lib/useSectionSpy'
import { PageIntro } from '../PageParts/PageParts'
import { agencyTiles, CatalogTiles, lifeEventTiles } from './CatalogTiles'
import { CategoryTiles } from './CategoryTiles'
import s from './CategoryHub.module.css'

/**
 * Xidmətlər page (Figma 451:8287) — title, plain search, then Kateqoriyalar, Həyat hadisələri and Qurumlar one under
 * the other, four cards in a row. The tabs stay at the top of the window: they light up with the section being read
 * and scroll to it on click. Search filters all three; a section with no match is left out, its tab too.
 */
export function CategoryHub() {
  const [query, setQuery] = useState('')

  const categories = serviceCategories.filter((category) => matches(query, category.label))
  const lifeEvents = lifeEventTiles.filter((tile) => matches(query, tile.name, tile.description))
  const agencies = agencyTiles.filter((tile) => matches(query, tile.name, tile.description))
  const counts: Record<HomeTab, number> = {
    kateqoriyalar: categories.length,
    'heyat-hadiseleri': lifeEvents.length,
    qurumlar: agencies.length,
  }
  const shown = homeTabs.filter((tab) => counts[tab.id] > 0)
  const { current, goTo } = useSectionSpy(shown.map((tab) => tab.id))

  // The bar is over the cards once its resting place has left the top of the window
  const edge = useRef<HTMLSpanElement>(null)
  const [stuck, setStuck] = useState(false)
  const empty = shown.length === 0
  useEffect(() => {
    if (!edge.current) return
    const observer = new IntersectionObserver(([entry]) => setStuck(!entry.isIntersecting && entry.boundingClientRect.top < 0))
    observer.observe(edge.current)
    return () => observer.disconnect()
  }, [empty])

  // `#qurumlar` opens the page at that section, `#neqliyyat` at that card
  useEffect(() => {
    const id = decodeURIComponent(window.location.hash.slice(1))
    if (homeTabs.some((tab) => tab.id === id)) goTo(id, false)
    else if (id) document.getElementById(id)?.scrollIntoView({ block: 'start' })
  }, [goTo])

  const select = (id: string) => {
    goTo(id)
    window.history.replaceState(null, '', id === 'kateqoriyalar' ? window.location.pathname : `#${id}`)
  }

  return (
    <>
      <PageIntro title="Xidmətlər">
        <SearchField label="Xidmət axtar" placeholder="Xidmət axtar..." value={query} onChange={setQuery} />
      </PageIntro>
      {empty ? (
        <p className={s.empty}>“{query}” üzrə heç nə tapılmadı</p>
      ) : (
        <div className={s.hub}>
          <span ref={edge} className={s.edge} aria-hidden="true" />
          <div className={cx(s.bar, stuck && s.stuck)}>
            <SectionTabs label="Xidmətlərin bölmələri" items={shown} current={current} onSelect={select} />
          </div>
          {shown.map((tab) => (
            <section key={tab.id} id={tab.id} aria-labelledby={`${tab.id}-basliq`} className={s.section}>
              <h2 id={`${tab.id}-basliq`} className="visually-hidden">
                {tab.label}
              </h2>
              {tab.id === 'kateqoriyalar' ? (
                <CategoryTiles categories={categories} />
              ) : (
                <CatalogTiles tiles={tab.id === 'qurumlar' ? agencies : lifeEvents} />
              )}
            </section>
          ))}
        </div>
      )}
    </>
  )
}

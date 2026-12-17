import { useEffect, useState } from 'react'
import { matches, SearchField } from '../../../components/SearchField/SearchField'
import { Tabs } from '../../../components/Tabs/Tabs'
import { serviceCategories } from '../../../data/cabinetServices'
import { homeTabs, type HomeTab } from '../../../data/home'
import { PageIntro } from '../PageParts/PageParts'
import { agencyTiles, CatalogTiles, lifeEventTiles } from './CatalogTiles'
import { CategoryTiles } from './CategoryTiles'
import s from './CategoryHub.module.css'

const PANEL_ID = 'xidmetler-panel'
const isTab = (id: string): id is HomeTab => homeTabs.some((tab) => tab.id === id)

/** `#heyat-hadiseleri` / `#qurumlar` open that tab, so each one has its own address. */
function tabFromHash(): HomeTab {
  const hash = window.location.hash.slice(1)
  return isTab(hash) ? hash : 'kateqoriyalar'
}

const nouns: Record<HomeTab, string> = {
  kateqoriyalar: 'kateqoriya',
  'heyat-hadiseleri': 'həyat hadisəsi',
  qurumlar: 'qurum',
}

/** Xidmətlər page (Figma 451:8287) — title, plain search, then Kateqoriyalar · Həyat hadisələri · Qurumlar, four cards in a row. */
export function CategoryHub() {
  const [query, setQuery] = useState('')
  const [tab, setTab] = useState<HomeTab>(tabFromHash)

  useEffect(() => {
    const onHash = () => {
      const hash = window.location.hash.slice(1)
      if (isTab(hash)) setTab(hash)
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  const select = (id: string) => {
    if (!isTab(id)) return
    setTab(id)
    window.history.replaceState(null, '', id === 'kateqoriyalar' ? window.location.pathname : `#${id}`)
  }

  const categories = serviceCategories.filter((category) => matches(query, category.label))
  const tiles = (tab === 'heyat-hadiseleri' ? lifeEventTiles : agencyTiles).filter((tile) => matches(query, tile.name, tile.description))
  const count = tab === 'kateqoriyalar' ? categories.length : tiles.length

  return (
    <>
      <PageIntro title="Xidmətlər">
        <SearchField label="Xidmət axtar" placeholder="Xidmət axtar..." value={query} onChange={setQuery} />
      </PageIntro>
      <section aria-label="Xidmətlər" className={s.section}>
        <Tabs label="Xidmətlərin bölgüsü" items={homeTabs} value={tab} onChange={select} panelId={PANEL_ID} surface="page" />
        <div id={PANEL_ID} role="tabpanel" aria-labelledby={`${PANEL_ID}-${tab}`}>
          {count === 0 ? (
            <p className={s.empty}>
              “{query}” üzrə {nouns[tab]} tapılmadı
            </p>
          ) : tab === 'kateqoriyalar' ? (
            <CategoryTiles categories={categories} />
          ) : (
            <CatalogTiles tiles={tiles} />
          )}
        </div>
      </section>
    </>
  )
}

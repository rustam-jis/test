import { useRef, useState } from 'react'
import { CatalogVisual } from '../../components/CatalogVisual/CatalogVisual'
import type { Visual } from '../../components/CategoryItem/CategoryItem'
import { matches, SearchField } from '../../components/SearchField/SearchField'
import { SegmentedControl } from '../../components/SegmentedControl/SegmentedControl'
import { ServiceButton } from '../../components/ServiceButton/ServiceButton'
import { ServiceTile } from '../../components/ServiceTile/ServiceTile'
import { catalogAgencies, catalogCategories, catalogLifeEvents } from '../../data/catalog'
import { homeTabs, toneTints, type HomeTab, type Tone } from '../../data/home'
import { lifeEvent3d, lifeEventArtBox } from '../../data/lifeEvents3d'
import { cx } from '../../lib/cx'
import { useHashSection } from '../../lib/useHashSection'
import s from './CatalogCards.module.css'
import { useGather } from './useGather'

/** Cards per desktop row; the last card of the last row is the closing "all" card. */
const COLUMNS = 4

type Entry = { name: string; href: string; visual: Visual; description?: string; count?: number }
type LifeEventArt = 'icon' | '3d'

/** A life event's art: the kit outline icon, or (V-5, V-6) the 3D art on the same accent tint where there is one. */
function lifeEventVisual(name: string, tone: Tone, icon: string, art: LifeEventArt): Visual {
  const src = art === '3d' ? lifeEvent3d[name] : undefined
  if (!src) return { kind: 'icon', tone, icon, size: 32 }
  return { kind: 'illustration', tint: toneTints[tone], layers: [{ src, img: lifeEventArtBox }] }
}

function entriesFor(tab: HomeTab, lifeArt: LifeEventArt): Entry[] {
  if (tab === 'kateqoriyalar')
    return catalogCategories.map(({ name, href, tint, layers, description, count }) => ({
      name,
      href,
      visual: { kind: 'illustration', tint, layers },
      description,
      count,
    }))
  if (tab === 'heyat-hadiseleri')
    return catalogLifeEvents.map(({ name, href, tone, icon, description, count }) => ({
      name,
      href,
      visual: lifeEventVisual(name, tone, icon, lifeArt),
      description,
      count,
    }))
  return catalogAgencies.map(({ name, href, logo, bounds, description, count }) => ({
    name,
    href,
    visual: { kind: 'logo', logo, bounds },
    description,
    count,
  }))
}

/** Closing card per tab: V-5 lead + chip, V-4 subtitle; 840+ and 32 match the hero line. */
const lifeEventServices = catalogLifeEvents.reduce((sum, event) => sum + event.count, 0)
const allCard: Record<HomeTab, { description: string; chip: string; subtitle: string }> = {
  kateqoriyalar: { description: 'Bütün kateqoriyalar bir yerdə', chip: '840+ xidmət', subtitle: '840+ xidmət' },
  'heyat-hadiseleri': {
    description: 'Bütün həyat hadisələri bir yerdə',
    chip: `${lifeEventServices} xidmət`,
    subtitle: `${catalogLifeEvents.length} həyat hadisəsi`,
  },
  qurumlar: { description: '32 dövlət qurumunun hamısı', chip: '840+ xidmət', subtitle: '32 dövlət qurumu' },
}

/** "Hamısı" art: a folder of four tinted tiles — the entries that did not fit, wrapping to the start. */
/** Identity of an entry's art, so the mosaic doesn't repeat a picture already on a card (shared 3D art). */
const artKey = (visual: Visual) =>
  visual.kind === 'illustration'
    ? visual.layers.map((layer) => layer.src).join('|')
    : visual.kind === 'icon'
      ? visual.icon
      : visual.logo.src

function Mosaic({ entries, from, compact }: { entries: Entry[]; from: number; compact?: boolean }) {
  // Peek at the next entries in order. With 3D life-event art, skip an entry whose art is shared and
  // already on screen, or that has no 3D art (a lone outline icon among 3D pictures); a tab whose art
  // is all one kind keeps the same mosaic as before.
  const kind = entries[0]?.visual.kind
  const keys = entries.map((entry) => artKey(entry.visual))
  const shared = new Set(keys.filter((key, i) => keys.indexOf(key) !== i))
  const seen = new Set(keys.slice(0, from))
  const peek: Entry[] = []
  for (let i = 0; i < entries.length && peek.length < 4; i++) {
    const index = (from + i) % entries.length
    if (entries[index].visual.kind !== kind) continue
    if (shared.has(keys[index]) && seen.has(keys[index])) continue
    seen.add(keys[index])
    peek.push(entries[index])
  }
  return (
    <span className={cx(s.mosaic, compact && s.compact)}>
      {peek.map((entry) => (
        <CatalogVisual key={entry.name} visual={entry.visual} className={s.mosaicTile} />
      ))}
    </span>
  )
}

type CatalogCardsProps = {
  /** `button` — large button-style cards (V-4); `tile` — big cards like the life-event card (V-5). */
  card: 'button' | 'tile'
  /** Desktop rows of 4, the closing card included: 3 on V-4 / V-5 (12 cards), 2 on V-6 (8 cards). */
  rows?: number
  /** What the block sits on: the V-1 hero gradient (white cards) or a white page (background/primary cards, V-6). */
  page?: 'gradient' | 'white'
  /** Cards gather in from the sides as the block scrolls into view (V-5, V-6). */
  gather?: boolean
  /** Life-event art: kit outline icons, or the 3D set (V-5, V-6). */
  lifeEventArt?: LifeEventArt
  /** Tabs on the left and a small search on the right, as wide as the last column of cards (V-6). */
  search?: boolean
}

/**
 * The V-1 catalog block (segmented Kateqoriyalar / Həyat hadisələri / Qurumlar) with larger cards
 * laid straight on the page, 4 per row on desktop; the last card leads to the full list
 * ("Hamısına keç" with button cards, "Hamısı" with tiles).
 */
export function CatalogCards({
  card,
  rows = 3,
  page = 'gradient',
  gather = false,
  lifeEventArt = 'icon',
  search = false,
}: CatalogCardsProps) {
  const [tab, setTab] = useState<HomeTab>('kateqoriyalar')
  const [query, setQuery] = useState('')
  const section = useRef<HTMLElement>(null)
  const gridRef = useRef<HTMLUListElement>(null)
  // `#qurumlar` and the other tab ids open that tab (cards of the V-6 hero)
  useHashSection(section, (hash) => {
    const target = homeTabs.find((item) => item.id === hash)
    if (target) {
      setTab(target.id)
      setQuery('')
    }
    return target !== undefined
  })
  const searching = query.trim() !== ''
  // While searching the cards stay still: results should not fly in on every letter
  useGather(gridRef, gather && !searching, [tab, card, rows])
  const id = `catalog-${card}`
  const found = (id: HomeTab) =>
    entriesFor(id, lifeEventArt).filter(({ name, description }) => matches(query, name, description))
  const entries = searching ? found(tab) : entriesFor(tab, lifeEventArt)
  const limit = searching ? entries.length : rows * COLUMNS - 1
  /* The other tabs that have a match, offered under the results of this one */
  const elsewhere = searching
    ? homeTabs.filter((item) => item.id !== tab).map((item) => ({ ...item, count: found(item.id).length })).filter((item) => item.count > 0)
    : []
  const surface = page === 'white' ? 'bg' : 'white'
  const closingSurface = page === 'white' ? 'outline' : 'alpha'
  /* Category names are short; agency and life-event names get the smaller title for balance. */
  const titleSize = tab === 'kateqoriyalar' ? 'large' : 'small'

  return (
    <section
      ref={section}
      tabIndex={-1}
      className={cx(s.section, card === 'tile' && s.tiles, searching && s.searching)}
      aria-label="Xidmət kataloqu"
    >
      <div className={cx(s.header, search && s.split)}>
        <SegmentedControl items={homeTabs} value={tab} onChange={setTab} label="Kataloq" idPrefix={id} className={s.tabs} />
        {search && (
          <SearchField label="Kataloqda axtar" placeholder="Kataloqda axtar..." value={query} onChange={setQuery} className={s.search} />
        )}
      </div>
      <div role="tabpanel" id={`${id}-panel-${tab}`} aria-labelledby={`${id}-tab-${tab}`} className={s.panel}>
        {search && (
          <p className="visually-hidden" aria-live="polite">
            {searching ? `${entries.length} nəticə` : ''}
          </p>
        )}
        {searching && entries.length === 0 ? (
          <div className={s.empty}>
            <p className={s.emptyTitle}>Bu bölmədə nəticə tapılmadı</p>
            <p className={s.emptyText}>
              {elsewhere.length ? 'Digər bölmələrdə uyğun nəticə var' : 'Başqa sözlə axtarın və ya yazılışı yoxlayın'}
            </p>
          </div>
        ) : card === 'button' ? (
          <ul ref={gridRef} className={s.grid}>
            {entries.slice(0, limit).map(({ name, href, visual, count }) => (
              <li key={name} className={s.cell}>
                <ServiceButton
                  name={name}
                  href={href}
                  visual={visual}
                  subtitle={tab === 'kateqoriyalar' ? `${count} xidmət` : undefined}
                  surface={surface}
                  titleSize={titleSize}
                />
              </li>
            ))}
            {!searching && (
              <li className={s.cell}>
                <ServiceButton
                  name="Hamısına keç"
                  href="#"
                  art={<Mosaic entries={entries} from={limit} compact />}
                  subtitle={allCard[tab].subtitle}
                  surface={closingSurface}
                  arrow
                />
              </li>
            )}
          </ul>
        ) : (
          <ul ref={gridRef} className={s.grid}>
            {entries.slice(0, limit).map(({ name, href, visual, description, count }) => (
              <li key={name} className={s.cell}>
                <ServiceTile
                  name={name}
                  href={href}
                  visual={visual}
                  description={description}
                  chip={count !== undefined ? `${count} xidmət` : undefined}
                  titleSize={titleSize}
                  surface={surface}
                />
              </li>
            ))}
            {!searching && (
              <li className={s.cell}>
                <ServiceTile
                  name="Hamısı"
                  href="#"
                  art={<Mosaic entries={entries} from={limit} />}
                  description={allCard[tab].description}
                  chip={allCard[tab].chip}
                  titleSize={titleSize}
                  surface={closingSurface}
                />
              </li>
            )}
          </ul>
        )}
        {elsewhere.length > 0 && (
          <ul className={s.elsewhere} aria-label="Digər bölmələrdəki nəticələr">
            {elsewhere.map((item) => (
              <li key={item.id}>
                <button type="button" className={s.elsewhereItem} onClick={() => setTab(item.id)}>
                  {item.label}: {item.count} nəticə
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  )
}

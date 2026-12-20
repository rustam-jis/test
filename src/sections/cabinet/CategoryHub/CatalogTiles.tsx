import { CatalogVisual } from '../../../components/CatalogVisual/CatalogVisual'
import type { Visual } from '../../../components/CategoryItem/CategoryItem'
import { catalogAgencies, catalogLifeEvents } from '../../../data/catalog'
import { categories, toneTints } from '../../../data/home'
import { lifeEvent3d, lifeEventArtBox, lifeEventKitTone } from '../../../data/lifeEvents3d'
import s from './CategoryTiles.module.css'

/** A Həyat hadisələri or Qurumlar card: the same tile as a category, with the entry's own art. */
export type CatalogTile = {
  id: string
  name: string
  description: string
  count: number
  href: string
  visual: Visual
}

const slug = (name: string) =>
  name
    .toLocaleLowerCase('az')
    .replace(/[əä]/g, 'e')
    .replace(/ı/g, 'i')
    .replace(/ö/g, 'o')
    .replace(/ü/g, 'u')
    .replace(/ş/g, 's')
    .replace(/ç/g, 'c')
    .replace(/ğ/g, 'g')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

/** "Sosial yardım alıram" has no 3D art of its own: it takes the Sosial category's shield. */
const social = categories.find((category) => category.name === 'Sosial müdafiə və təminat')!

/** Life events: 3D art on a tinted circle (kit `.illustration / life events`, monochrome=no). */
export const lifeEventTiles: CatalogTile[] = catalogLifeEvents.map(({ name, href, tone, icon, description, count }) => {
  const art = lifeEvent3d[name]
  const visual: Visual = art
    ? { kind: 'illustration', tint: toneTints[lifeEventKitTone[name] ?? tone], layers: [{ src: art, img: lifeEventArtBox }] }
    : name === 'Sosial yardım alıram'
      ? { kind: 'illustration', tint: social.tint, layers: social.layers }
      : { kind: 'icon', tone, icon, size: 32 }
  return { id: `hadise-${slug(name)}`, name, href, description, count, visual }
})

export const agencyTiles: CatalogTile[] = catalogAgencies.map(({ name, href, logo, bounds, description, count }) => ({
  id: `qurum-${slug(name)}`,
  name,
  href,
  description,
  count,
  visual: { kind: 'logo', logo, bounds },
}))

/** Four in a row, like the categories: art, name, number of services. */
export function CatalogTiles({ tiles }: { tiles: CatalogTile[] }) {
  return (
    <ul className={s.grid}>
      {tiles.map((tile) => (
        <li key={tile.id} id={tile.id} className={s.item}>
          <a href={tile.href} className={s.tile}>
            <CatalogVisual visual={tile.visual} className={s.visual} />
            <span className={s.text}>
              <span className={s.name}>{tile.name}</span>
              <span className={s.status}>{tile.count} xidmət</span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}


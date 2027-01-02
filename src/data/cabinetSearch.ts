import iconBriefcase from '../assets/cabinet/icons/briefcase-business-24.svg'
import iconCar from '../assets/cabinet/icons/car-front-24.svg'
import iconDocument from '../assets/cabinet/icons/file-check-24.svg'
import iconEvent from '../assets/cabinet/icons/users-round-24.svg'
import iconService from '../assets/cabinet/icons/file-text-24.svg'
import { matches } from '../components/SearchField/SearchField'
import { catalogLifeEvents } from './catalog'
import { documentHref, documentsBase, documentsOf, documentTypes } from './documents'
import { searchCatalog } from './search'
import { certificateHref, contractsService, workServices } from './work'

/*
 * Ana səhifə search (Figma website 652:4734–6061): the citizen's services, documents and life events.
 * Demo data; replace with the search API.
 */

export type SearchRow = { title: string; note?: string; icon: string; href: string; /** Words it is also found by. */ words?: string }

/** "Son axtarışlarınız" before the citizen has searched here. */
export const cabinetRecentSearches = ['Etibarnamə', 'Nömrələrim', 'Yaşayış yeri', 'Tibbi arayış', 'Ailə', 'Sağlamlıq']

const powers = `${documentsBase}/etibarnameler`

const popular: SearchRow[] = [
  { title: 'Qurumlarda təmsilçilik etibarnaməsi', icon: iconService, href: powers },
  { title: 'Nəqliyyat vasitəsindən istifadə üçün etibarnamənin verilməsi', icon: iconCar, href: powers },
  { title: 'İş yeri haqqında arayış', icon: iconBriefcase, href: certificateHref },
]

/** "Ən çox axtarılan": three on the first visit, two under the recent searches. */
export const popularRows = (count: number) => popular.slice(0, count)

const services: SearchRow[] = [
  { title: 'Etibarnamələrim', icon: iconService, href: powers },
  popular[1],
  popular[0],
  popular[2],
  ...[contractsService, ...workServices].map(({ title, subtitle, icon, href }) => ({ title, note: subtitle, icon, href })),
]

const documents: SearchRow[] = documentTypes.flatMap((type) =>
  documentsOf(type).map((document) => ({ title: document.title, note: document.meta, icon: iconDocument, href: documentHref(type, document), words: type.title })),
)

const lifeEvents: SearchRow[] = [
  { title: 'Avtomobil alqı-satqısı', icon: iconCar, href: '#', words: 'Etibarnamə, sığorta, nəqliyyat' },
  { title: 'Avtomobilin qeydiyyatı', icon: iconCar, href: '#', words: 'Etibarnamə, texpasport, nəqliyyat' },
  ...catalogLifeEvents.map(({ name, description, href }) => ({ title: name, note: description, icon: iconEvent, href })),
]

export type SearchGroup = { title: string; rows: SearchRow[] }

export function searchCabinet(query: string): SearchGroup[] {
  const find = (rows: SearchRow[], count: number) => rows.filter((row) => matches(query, row.title, row.note, row.words)).slice(0, count)
  const own = find(services, 3)
  const catalog = searchCatalog(query)
    .services.filter(({ title }) => matches(query, title))
    .map(({ title, agency }) => ({ title, note: agency, icon: iconService, href: '#' }))
  return [
    { title: 'Məlumat və xidmətlər', rows: [...own, ...catalog].slice(0, 3) },
    { title: 'Sənədlərim', rows: find(documents, 2) },
    { title: 'Həyat hadisələri', rows: find(lifeEvents, 2) },
  ].filter((group) => group.rows.length > 0)
}

/** Nothing found: services that share a word with the question. */
export const similarRows = (query: string): SearchRow[] =>
  searchCatalog(query)
    .services.slice(0, 3)
    .map(({ title, agency }) => ({ title, note: agency, icon: iconService, href: '#' }))

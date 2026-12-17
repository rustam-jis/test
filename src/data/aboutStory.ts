import { agencies, categories, type IllustrationLayer } from './home'
import { govLogos } from './homeV2'

/*
 * "mygov nədir?" story page (no Figma frame). Copy and ages are ours; the figures (32 agencies, 840 services,
 * no queue / paper / commission) and the sample services repeat what Home, the search and the Kabinet already say.
 *
 * Images: `assets/story` holds small AVIF copies of the art the site already uses (crops are percentages,
 * so they fit the copies as they are). Swapped by file name.
 */

const small = import.meta.glob<string>('../assets/story/*/*.avif', { eager: true, import: 'default' })
const originals = import.meta.glob<string>(['../assets/categories/*.png', '../assets/logos/gov/*.png'], {
  eager: true,
  import: 'default',
})

const art = (folder: 'life' | 'photos', name: string) => small[`../assets/story/${folder}/${name}.avif`]

/** Original image URL → its small copy. */
const lightCopy = new Map(
  Object.entries(originals).map(([path, url]) => {
    const name = path.split('/').pop()!.replace('.png', '.avif')
    return [url, small[`../assets/story/${path.includes('/gov/') ? 'gov' : 'categories'}/${name}`] ?? url]
  }),
)
const lighten = (layers: IllustrationLayer[]) => layers.map((l) => ({ ...l, src: lightCopy.get(l.src) ?? l.src }))

/* ── Floating tiles ───────────────────────────────────── */

export type StoryTile = {
  kind: 'agency' | 'category' | 'life' | 'photo'
  layers: IllustrationLayer[]
  /** Plate colour as a `var(--token)`; `life` art has no plate. */
  tint?: string
}

const agencyTiles: StoryTile[] = [
  ...agencies.map((a) => a.logo),
  govLogos.azeriqaz,
  govLogos.azerisiq,
  govLogos.azersu,
].map((logo) => ({ kind: 'agency', layers: lighten([logo]), tint: 'var(--logo-plate)' }))

const categoryTiles: StoryTile[] = categories.map((c) => ({ kind: 'category', layers: lighten(c.layers), tint: c.tint }))

const cover = { inset: 0, width: '100%', height: '100%', objectFit: 'cover' } as const
const plain = { inset: 0, width: '100%', height: '100%' } as const

const photoTiles: StoryTile[] = ['ovlad', 'mezun', 'aile', 'ev', 'teqaud', 'avtomobil'].map((name) => ({
  kind: 'photo',
  layers: [{ src: art('photos', name), img: cover }],
}))

const lifeTiles: StoryTile[] = [
  'avtomobil-alisi',
  'xarice-seyahet',
  'sexsiyyet-vesiqesi',
  'saglamliq',
  'biznesin-acilmasi',
  'yasayis-yerinin-deyismesi',
  'ev-alisi',
  'usaq-dogulmasi',
  'ali-tehsil',
].map((name) => ({ kind: 'life', layers: [{ src: art('life', name), img: plain }] }))

export const storyTiles: StoryTile[] = [...agencyTiles, ...categoryTiles, ...photoTiles, ...lifeTiles]

/* ── Scenes ───────────────────────────────────────────── */

/** "Əvvəl": the stops the dot has to run between. x / y are % of the stage: [desktop, phone]. */
export const oldStops: { label: string; desktop: [number, number]; phone: [number, number]; tilt: number }[] = [
  { label: 'Növbə № 87', desktop: [15, 50], phone: [26, 40], tilt: -5 },
  { label: 'Pəncərə 4', desktop: [36, 80], phone: [76, 48], tilt: 4 },
  { label: 'Surət', desktop: [51, 47], phone: [24, 57], tilt: -3 },
  { label: 'Kabinet 12', desktop: [68, 82], phone: [72, 67], tilt: 6 },
  { label: 'Möhür', desktop: [85, 49], phone: [30, 76], tilt: -4 },
  { label: 'Qəbz', desktop: [63, 62], phone: [70, 85], tilt: 5 },
]

export const agencyTotal = 32
export const serviceTotal = 840

export const lifeStages: { age: number; title: string; text: string; image: string }[] = [
  { age: 0, title: 'Dünyaya gəldiniz', text: 'Doğum haqqında şəhadətnamə evdən çıxmadan alınır.', image: art('life', 'usaq-dogulmasi') },
  { age: 6, title: 'Məktəbə getdiniz', text: 'Birinci sinfə qəbul üçün müraciət onlayn göndərilir.', image: art('life', 'mektebe-qebul') },
  { age: 18, title: 'Tələbə oldunuz', text: 'Elektron təhsil sənədləriniz həmişə əlinizin altındadır.', image: art('life', 'ali-tehsil') },
  { age: 22, title: 'İşə düzəldiniz', text: 'Məşğulluq məlumatlarınıza bir baxışda baxırsınız.', image: art('life', 'ise-qebul') },
  { age: 27, title: 'Ailə qurdunuz', text: 'Nikah haqqında şəhadətnamə üçün növbə gözləmirsiniz.', image: art('life', 'aile-qurma') },
  { age: 34, title: 'Ev aldınız', text: 'Əmlak çıxarışı bir neçə toxunuşla qarşınızdadır.', image: art('life', 'ev-alisi') },
  { age: 65, title: 'Təqaüdə çıxdınız', text: 'Pensiya üçün müraciət edirsiniz, qalanı bizdə.', image: art('life', 'pensiya') },
]

export const actions = [
  { id: 'search', verb: 'axtarırsınız', text: 'Öz sözlərinizlə yazın: süni intellekt lazım olan xidməti tapır.' },
  { id: 'apply', verb: 'müraciət edirsiniz', text: 'Evdən, işdən, yoldan. Platforma 7/24 açıqdır.' },
  { id: 'pay', verb: 'ödəyirsiniz', text: 'Kommunal, rüsum və cərimələr bir yerdə, komissiyasız.' },
  { id: 'track', verb: 'izləyirsiniz', text: 'Müraciətinizin hansı mərhələdə olduğunu hər an görürsünüz.' },
] as const

/** Struck out one by one by the dot. */
export const goneWords = ['Növbə', 'Kağız', 'Komissiya', 'Qapı-qapı gəzmək']

export const supportChat = {
  question: 'Sürücülük vəsiqəmi necə dəyişim?',
  /** From the authored AI answer in `data/search.ts`. */
  answer:
    'Onlayn dəyişə bilərsiniz. Müraciəti Dövlət Yol Polisi icra edir, yeni vəsiqə 5 iş günü ərzində hazırlanır.',
}

export const supportChannels = ['Süni intellekt köməkçisi', 'Dəstək mərkəzi', 'Tez-tez verilən suallar', 'Təlimatlar']

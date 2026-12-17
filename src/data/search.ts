/*
 * Demo data for the Home search (`search / ai` focus · typing · result states).
 * Replace with the real search / AI API when it is available. Texts the Figma
 * variants show are used as-is; the rest of the catalogue is sample content.
 */
import governmentLogo from '../assets/logos/gov/din.png'

export type SearchService = {
  title: string
  agency: string
  logo: string
  online?: boolean
  /** Authored AI answer (only the Figma example has one). */
  answer?: { text: string; steps: string[]; sources: string[] }
}

export type SearchAgency = { name: string; logo: string; serviceCount: number }

export type SearchResults = { services: SearchService[]; agencies: SearchAgency[]; total: number }

export type AiAnswer = { text: string; steps: string[]; sources: string[]; service?: SearchService }

/** Figma `search / ai` · focus: "Son axtarışlar" shown before the user has searched. */
export const defaultRecentSearches = ['Məhkumluq arayışı', 'Pensiya kalkulyatoru', 'Doğum haqqında şəhadətnamə']

/** Figma `search / ai` · focus: "Populyar axtarışlar". */
export const popularSearches = ['Şəxsiyyət vəsiqəsi', 'Yaşayış yeri arayışı', 'Sürücülük vəsiqəsi', 'Pensiya', 'Əmlak çıxarışı']

const DIN = 'Daxili İşlər Nazirliyi'
const ADLIYYE = 'Ədliyyə Nazirliyi'
const EESMN = 'Əmək və Əhalinin Sosial Müdafiəsi Nazirliyi'
const EMDX = 'Əmlak Məsələləri Dövlət Xidməti'

// The kit's `.logo / government` image stands in for every agency logo, as in Figma.
const services: SearchService[] = [
  {
    title: 'Sürücülük vəsiqəsinin dəyişdirilməsi',
    agency: DIN,
    logo: governmentLogo,
    online: true,
    answer: {
      text: 'Sürücülük vəsiqəsini “mygov” portalında onlayn dəyişə bilərsiniz. Müraciəti Daxili İşlər Nazirliyinin Dövlət Yol Polisi icra edir, yeni vəsiqə 5 iş günü ərzində hazırlanır.',
      steps: [
        '“mygov ID” ilə sistemə daxil olun.',
        '“Sürücülük vəsiqəsinin dəyişdirilməsi” xidmətini seçin.',
        'Dövlət rüsumunu onlayn ödəyin və vəsiqəni ASAN xidmətdən götürün.',
      ],
      sources: [DIN, 'Xidmət təsviri'],
    },
  },
  { title: 'Sürücülük vəsiqəsinin dublikatının verilməsi', agency: DIN, logo: governmentLogo },
  { title: 'Beynəlxalq sürücülük vəsiqəsinin verilməsi', agency: DIN, logo: governmentLogo },
  { title: 'Məhkumluq haqqında arayışın verilməsi', agency: DIN, logo: governmentLogo },
  { title: 'Şəxsiyyət vəsiqəsinin verilməsi', agency: DIN, logo: governmentLogo },
  { title: 'Yaşayış yeri haqqında arayışın verilməsi', agency: DIN, logo: governmentLogo },
  { title: 'Doğum haqqında şəhadətnamənin verilməsi', agency: ADLIYYE, logo: governmentLogo },
  { title: 'Nikah haqqında şəhadətnamənin verilməsi', agency: ADLIYYE, logo: governmentLogo },
  { title: 'Əmək pensiyasının təyin edilməsi', agency: EESMN, logo: governmentLogo },
  { title: 'Pensiya kalkulyatoru', agency: EESMN, logo: governmentLogo },
  { title: 'İşsizlik müavinətinin təyin edilməsi', agency: EESMN, logo: governmentLogo },
  { title: 'Daşınmaz əmlak üzrə çıxarışın verilməsi', agency: EMDX, logo: governmentLogo },
]

const agencies: SearchAgency[] = [DIN, ADLIYYE, EESMN, EMDX].map((name) => ({
  name,
  logo: governmentLogo,
  serviceCount: services.filter((service) => service.agency === name).length,
}))

const words = (text: string) =>
  text
    .toLocaleLowerCase('az')
    .split(/[^\p{L}\p{N}]+/u)
    .filter((word) => word.length >= 3)

/** How many query words match the start of a word in `text` (first 5 letters ≈ Azerbaijani stem). */
function score(queryWords: string[], text: string) {
  const textWords = words(text)
  return queryWords.filter((q) => textWords.some((w) => w.startsWith(q.slice(0, 5)))).length
}

export function searchCatalog(query: string): SearchResults {
  const queryWords = words(query)
  if (queryWords.length === 0) return { services: [], agencies: [], total: 0 }

  const rankedServices = services
    .map((service, index) => ({ service, index, score: score(queryWords, service.title) }))
    .filter((r) => r.score > 0)
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .map((r) => r.service)

  const agencyNames = new Set([
    ...rankedServices.map((service) => service.agency),
    ...agencies.filter((agency) => score(queryWords, agency.name) > 0).map((agency) => agency.name),
  ])
  const matchedAgencies = agencies.filter((agency) => agencyNames.has(agency.name))

  return {
    services: rankedServices,
    agencies: matchedAgencies,
    total: rankedServices.length + matchedAgencies.length,
  }
}

/** Demo stand-in for the AI answer: the authored Figma answer, or one built from the best match. */
export function answerFor(query: string, results: SearchResults): AiAnswer {
  const service = results.services[0]
  if (!service) {
    return {
      text: `“${query}” üzrə uyğun xidmət tapılmadı. Sualı başqa sözlərlə yazmağa çalışın.`,
      steps: [],
      sources: [],
    }
  }
  if (service.answer) return { ...service.answer, service }
  return {
    text: `“${service.title}” xidmətinə mygov portalı üzərindən müraciət edə bilərsiniz. Xidməti ${service.agency} göstərir.`,
    steps: [
      '“mygov ID” ilə sistemə daxil olun.',
      `“${service.title}” xidmətini seçin.`,
      'Müraciəti göndərin və nəticəni şəxsi kabinetdə izləyin.',
    ],
    sources: [service.agency, 'Xidmət təsviri'],
    service,
  }
}

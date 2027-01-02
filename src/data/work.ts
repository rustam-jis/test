import type { LozengeType } from '../components/Lozenge/Lozenge'
import type { ListField } from '../components/ListItem/ListItem'
import { cabinetBase } from '../lib/cabinetPath'
import { workHref } from './cabinetHome'
import { workplaces } from './categoryHub'
import { documentHref, documentTypes, NEW, typeHref, type CitizenDocument } from './documents'

import iconCalculator from '../assets/cabinet/icons/captions-24.svg'
import iconAccount from '../assets/cabinet/icons/file-chart-column-increasing-24.svg'
import iconCertificate from '../assets/cabinet/icons/file-check-corner-24.svg'
import iconContract from '../assets/cabinet/icons/file-pen-line-24.svg'
import iconFlame from '../assets/cabinet/icons/flame-24.svg'
import iconHardHat from '../assets/cabinet/icons/hard-hat-24.svg'
import iconLayers from '../assets/cabinet/icons/layers-plus-24.svg'
import iconRuler from '../assets/cabinet/icons/pencil-ruler-24.svg'
import iconToolbox from '../assets/cabinet/icons/toolbox-24.svg'
import iconUserStar from '../assets/cabinet/icons/user-star-24.svg'
import iconWallet from '../assets/cabinet/icons/wallet-minimal-24.svg'

/*
 * Məlumatlar və xidmətlər · Məşğulluq (Figma KwvFUEN7PmgmTli9lBhUzL, 1:5). Demo data; replace with the cabinet API.
 */

export const servicesHref = `${cabinetBase}/xidmetler`

const contracts = documentTypes.find((type) => type.id === 'muqavileler')!
const certificates = documentTypes.find((type) => type.id === 'arayislar')!
const allContracts = contracts.categories.find((category) => category.id === 'is')!.documents

/* ── Demo variations ─────────────────────────────────── */

/**
 * Which variation of the page is shown (Figma Məşğulluq 1:5): `?hal=2-is-yeri | yoxdur | yuklenir | xeta | sehife-xetasi`.
 * Demo only; without it — one workplace.
 */
const variations = ['2-is-yeri', 'yoxdur', 'yuklenir', 'xeta', 'sehife-xetasi'] as const
export type WorkVariation = (typeof variations)[number]
const query = new URLSearchParams(window.location.search)
export const workVariation = variations.find((name) => name === query.get('hal'))

/* ── İş yerləri ───────────────────────────────────────── */

export type Job = {
  id: string
  employer: string
  position: string
  /** Under the employer in the selector. */
  role: string
  experience: string
  status: { label: string; type: LozengeType }
  details: ListField[]
}

const kapital = workplaces.find((place) => place.id === 'kapital')!

const everyJob: Job[] = [
  {
    // The same workplace as on Ana səhifə
    id: kapital.id,
    employer: kapital.employer,
    position: kapital.position,
    role: 'Baş mütəxəssis',
    experience: kapital.facts[0].value,
    status: kapital.status,
    details: [
      { label: 'İşəgötürənin tam adı', value: 'Kapital Bank Açıq Səhmdar Cəmiyyəti' },
      { label: 'Struktur bölmənin adı', value: 'İnsan resurslarının idarə edilməsi departamenti' },
      { label: 'Əmək müqaviləsinin müddətinin növü', value: 'İllik' },
      { label: 'Aylıq əməkhaqqı', value: '2 500,00 ₼' },
      { label: 'Əmək müqaviləsinin bağlandığı tarix', value: '10.06.2026' },
      { label: 'Əmək müqaviləsinin bitdiyi tarix', value: '10.06.2027' },
    ],
  },
  {
    id: 'jeyhun',
    employer: 'Jeyhun Imanov Studio',
    position: 'Layihə meneceri',
    role: 'Layihə meneceri',
    experience: '9 ay',
    status: { label: 'Qüvvədədir', type: 'positive' },
    details: [
      { label: 'İşəgötürənin tam adı', value: 'Jeyhun Imanov Studio' },
      { label: 'Struktur bölmənin adı', value: 'Layihələrin idarə edilməsi' },
      { label: 'Əmək müqaviləsinin müddətinin növü', value: 'İllik' },
      { label: 'Aylıq əməkhaqqı', value: '1 500,00 ₼' },
      { label: 'Əmək müqaviləsinin bağlandığı tarix', value: '01.03.2026' },
      { label: 'Əmək müqaviləsinin bitdiyi tarix', value: '01.03.2027' },
    ],
  },
]

export const jobs = workVariation === '2-is-yeri' ? everyJob : everyJob.slice(0, 1)

/** The workplace named in the address (`?is-yeri=`), or the first one. */
export const startJob = (jobs.find((job) => job.id === query.get('is-yeri')) ?? jobs[0]).id

/* ── Əmək müqavilələri ────────────────────────────────── */

/** Each contract has its own page inside Məşğulluq: `…/mesgulluq/m-114900`. */
export const contractHref = (contract: CitizenDocument) => `${workHref}/${contract.id}`
export const newContractHref = `${typeHref(contracts)}/${NEW}#is`

export const workContracts = allContracts.filter((contract) => everyJob.some((job) => job.employer === contract.party && jobs.includes(job)))
export const findContract = (id: string) => allContracts.find((contract) => contract.id === id)

/** What the contract page shows besides the document: demo amounts, only for the contracts that are drawn. */
const salaries: Record<string, string> = { 'm-114900': '3 000,00 ₼', 'm-078110': '2 500,00 ₼' }

export function contractFacts(contract: CitizenDocument) {
  const employer = everyJob.find((job) => job.employer === contract.party)
  return {
    employer: employer?.details[0].value ?? contract.party ?? '',
    number: contract.fields.find((field) => field.label === 'Müqavilənin nömrəsi')?.value ?? '',
    salary: salaries[contract.id],
  }
}

/* ── İş yerinə dair arayış ────────────────────────────── */

export const certificateHref = `${workHref}/arayis`
/** The certificate for this workplace; the variation goes along, or the second workplace would be lost. */
export const jobCertificateHref = (job: Job) => (jobs.length > 1 ? `${certificateHref}?hal=${workVariation}&is-yeri=${job.id}` : certificateHref)
export const certificatesHref = typeHref(certificates)
export const contractsHref = `${typeHref(contracts)}#is`

const ready = certificates.categories.flatMap((category) => category.documents).find((document) => document.id === 'r-101450')!
/** The one the citizen already has: it may be enough. */
export const readyCertificate = {
  href: documentHref(certificates, ready),
  until: ready.fields.find((field) => field.label === 'Etibarlılıq müddəti')!.value,
}

export const purposes = [
  { id: 'viza', label: 'Viza' },
  { id: 'kredit', label: 'Kredit' },
  { id: 'ipoteka', label: 'İpoteka' },
  { id: 'diger', label: 'Digər' },
] as const
export type Purpose = (typeof purposes)[number]['id']
export const purposeText = (id: Purpose) => (id === 'diger' ? 'Digər' : `${purposes.find((item) => item.id === id)!.label} almaq üçün`)

/** In alphabetical order. Demo list; replace with the register of the Ministry of Foreign Affairs. */
export const embassies: { label: string; also?: string }[] = [
  { label: 'ABŞ Səfirliyi', also: 'Amerika Birləşmiş Ştatları USA' },
  { label: 'Almaniya Səfirliyi' },
  { label: 'Avstriya Səfirliyi' },
  { label: 'Belarus Səfirliyi' },
  { label: 'Belçika Səfirliyi' },
  { label: 'Birləşmiş Ərəb Əmirlikləri Səfirliyi', also: 'BƏƏ Dubay' },
  { label: 'Bolqarıstan Səfirliyi' },
  { label: 'Böyük Britaniya Səfirliyi', also: 'İngiltərə UK' },
  { label: 'Braziliya Səfirliyi' },
  { label: 'Çexiya Səfirliyi', also: 'Çex' },
  { label: 'Çin Səfirliyi' },
  { label: 'Fransa Səfirliyi' },
  { label: 'Gürcüstan Səfirliyi' },
  { label: 'Hindistan Səfirliyi' },
  { label: 'Xorvatiya Səfirliyi' },
  { label: 'İspaniya Səfirliyi' },
  { label: 'İsrail Səfirliyi' },
  { label: 'İsveç Səfirliyi' },
  { label: 'İsveçrə Səfirliyi' },
  { label: 'İtaliya Konsulluğu' },
  { label: 'Koreya Respublikası Səfirliyi', also: 'Cənubi Koreya' },
  { label: 'Qazaxıstan Səfirliyi' },
  { label: 'Qətər Səfirliyi' },
  { label: 'Qırğızıstan Səfirliyi' },
  { label: 'Latviya Səfirliyi' },
  { label: 'Litva Səfirliyi' },
  { label: 'Macarıstan Səfirliyi' },
  { label: 'Misir Səfirliyi' },
  { label: 'Moldova Səfirliyi' },
  { label: 'Niderland Səfirliyi', also: 'Hollandiya' },
  { label: 'Özbəkistan Səfirliyi' },
  { label: 'Pakistan Səfirliyi' },
  { label: 'Polşa Səfirliyi' },
  { label: 'Rumıniya Səfirliyi' },
  { label: 'Rusiya Səfirliyi' },
  { label: 'Serbiya Səfirliyi' },
  { label: 'Səudiyyə Ərəbistanı Səfirliyi' },
  { label: 'Slovakiya Səfirliyi' },
  { label: 'Türkiyə Səfirliyi' },
  { label: 'Türkmənistan Səfirliyi' },
  { label: 'Ukrayna Səfirliyi' },
  { label: 'Yaponiya Səfirliyi' },
  { label: 'Yunanıstan Səfirliyi' },
]

const PHONE_LENGTH = 9

/** The digits after +994, however the number is written: 050…, 50…, +994 50…; `off` — how many are missing (below 0) or too many. */
export function readPhone(text: string) {
  const all = text.replace(/\D/g, '')
  const digits = all.startsWith('994') ? all.slice(3) : all.replace(/^0/, '')
  return { digits, off: digits.length - PHONE_LENGTH }
}

export const formatPhone = (digits: string) => `+994 (${digits.slice(0, 2)}) ${[digits.slice(2, 5), digits.slice(5, 7), digits.slice(7)].filter(Boolean).join(' ')}`

export const validEmail = (text: string) => /^[^\s@]+@[^\s@]+\.[^\s@.]{2,}$/.test(text)

type Row = { title: string; subtitle?: string; icon: string; href: string; status?: { label: string; type: LozengeType } }

export const workRequests: Row[] = [
  { title: 'İş yerinə dair arayış', subtitle: '16.12.2026 · Mərhələ 1 / 3', icon: iconCertificate, href: '#', status: { label: 'Qəbul edilib', type: 'warning' } },
  { title: 'İş yerinə dair arayış', subtitle: '12.10.2026 · Mərhələ 3 / 3', icon: iconCertificate, href: `${typeHref(certificates)}/r-101450`, status: { label: 'Sənəd hazırdır', type: 'positive' } },
]

/** A service of its own only while there is no workplace: otherwise the contracts have their own card on the page. */
export const contractsService: Row = { title: 'Əmək müqavilələrim', subtitle: 'Bütün müqavilələr, yeni müqavilənin bağlanması', icon: iconContract, href: `${typeHref(contracts)}#is` }

export const workServices: Row[] = [
  { title: 'Fərdi şəxsi hesab', subtitle: 'Məlumatlarım və arayışın alınması', icon: iconAccount, href: '#' },
  { title: 'Əmək pensiyası', subtitle: 'Məlumatlarım, pensiya kalkulyatoru', icon: iconWallet, href: '#' },
  { title: 'Məşğulluq', subtitle: 'Məlumatlarım və arayışın alınması', icon: iconRuler, href: '#' },
  { title: 'Özünüməşğulluq proqramı', subtitle: 'Məlumatlarım və arayışın alınması', icon: iconUserStar, href: '#' },
  { title: 'Peşə hazırlığı', icon: iconToolbox, href: '#' },
  { title: 'İnzibati xətalar', icon: iconHardHat, href: '#' },
  { title: 'Aktivlərlə təmin edilmə', icon: iconLayers, href: '#' },
  { title: 'İstehsalat zədəsi', icon: iconFlame, href: '#', status: { label: 'Yeni', type: 'positive' } },
  { title: 'Əməkhaqqını hesabla', icon: iconCalculator, href: '#' },
]

export { iconContract }

import type { LozengeType } from '../components/Lozenge/Lozenge'
import type { ListField } from '../components/ListItem/ListItem'
import { cabinetBase } from '../lib/cabinetPath'
import { workHref } from './cabinetHome'
import { workplaces } from './categoryHub'
import { documentHref, documentTypes, typeHref, type CitizenDocument } from './documents'

import iconCalculator from '../assets/cabinet/icons/captions-24.svg'
import iconCard from '../assets/cabinet/icons/credit-card-24.svg'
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
 * Məlumatlar və xidmətlər · Məşğulluq (Figma 522:522 and 522:1182), after the mobile kit's `category / work` and
 * `work / work_details`. Demo data; replace with the cabinet API.
 */

export const servicesHref = `${cabinetBase}/xidmetler`

const contracts = documentTypes.find((type) => type.id === 'muqavileler')!
const certificates = documentTypes.find((type) => type.id === 'arayislar')!
const allContracts = contracts.categories.find((category) => category.id === 'is')!.documents

export type Job = {
  id: string
  employer: string
  position: string
  experience: string
  status: { label: string; type: LozengeType }
  href: string
  details: ListField[]
  contracts: CitizenDocument[]
}

/** What the employer reports; the rest of a job is the same data as on Ana səhifə. */
const reported: Record<string, ListField[]> = {
  kapital: [
    { label: 'İşəgötürənin tam adı', value: 'Kapital Bank Açıq Səhmdar Cəmiyyəti' },
    { label: 'Struktur bölmənin adı', value: 'İnsan resurslarının idarə edilməsi departamenti' },
    { label: 'Vəzifə / peşənin adı', value: 'İnsan resursları üzrə baş mütəxəssis' },
    { label: 'Əmək müqaviləsinin müddətinin növü', value: 'İllik' },
    { label: 'Əmək müqaviləsinin bağlandığı tarix', value: '10.06.2026' },
    { label: 'Əmək müqaviləsinin bitdiyi tarix', value: '10.06.2027' },
    { label: 'Aylıq əməkhaqqı', value: '2 500,00 ₼' },
  ],
}

/** The same workplaces as in the Məşğulluq card ("1 iş yeri"). */
export const jobs: Job[] = workplaces
  .filter((place) => place.id in reported)
  .map((place) => ({
    id: place.id,
    employer: place.employer,
    position: place.position,
    experience: place.facts[0].value,
    status: place.status,
    href: `${workHref}/${place.id}`,
    details: reported[place.id],
    contracts: allContracts.filter((contract) => contract.party === place.employer),
  }))

export const contractHref = (contract: CitizenDocument) => documentHref(contracts, contract)

/** One line per contract that waits for a signature. */
export const workNotices = allContracts
  .filter((contract) => contract.state === 'pending')
  .map((contract) => ({ id: contract.id, text: 'Yeni əmək müqaviləsi imzanızı gözləyir', action: { label: 'İmzala', href: contractHref(contract) } }))

type Row = { title: string; subtitle?: string; icon: string; href: string; status?: { label: string; type: LozengeType } }

export const workRequests: Row[] = [
  { title: 'İş yerinə dair arayış', subtitle: '16.12.2026 · Mərhələ 1 / 3', icon: iconCertificate, href: '#', status: { label: 'Qəbul edilib', type: 'warning' } },
  { title: 'İş yerinə dair arayış', subtitle: '12.10.2026 · Mərhələ 3 / 3', icon: iconCertificate, href: `${typeHref(certificates)}/r-101450`, status: { label: 'Sənəd hazırdır', type: 'positive' } },
]

export const workServices: Row[] = [
  { title: 'Əmək müqavilələrim', subtitle: 'Bütün müqavilələr, yeni müqavilənin bağlanması', icon: iconContract, href: `${typeHref(contracts)}#is` },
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

export const jobActions: Row[] = [
  { title: 'İş yerinə dair arayış', icon: iconCertificate, href: '#' },
  { title: 'Əməkhaqqı kartını dəyiş', icon: iconCard, href: '#' },
]

export { iconContract }

import iconPlaneTakeoff from '../assets/cabinet/icons/plane-takeoff-24.svg'
import iconUsersRound from '../assets/cabinet/icons/users-round-24.svg'
import { cabinetBase } from '../lib/cabinetPath'
import { catalogEntry, homes, pensionCapital, vehicles, workplaces, type HubStatus, type Vehicle, type Workplace } from './categoryHub'

/*
 * Ana səhifə · "Əsas məlumatlarım" (Figma module view "görünüş=ana səhifə", 451:6439).
 * Every card shows what the citizen has and one main action; details live on the Xidmətlər page.
 * Demo data; replace with the cabinet API.
 *
 * The other states of the cards (Figma section 485:7842) open with URL parameters:
 *   ?avtomobil=0 | 1 | 2 | 4   ?mesgulluq=pensiyaci   ?baglama=0
 */
const preview = new URLSearchParams(window.location.search)

/* ── Ailə ─────────────────────────────────────────────── */

/** Services for the family as a whole, listed under the relatives. */
export const familyServices = [
  { label: 'Ailə üzvləri haqqında arayış', icon: iconUsersRound, href: '#' },
  { label: 'Azyaşlının ölkəni tərk etməsi üçün razılıq', icon: iconPlaneTakeoff, href: '#' },
]

/* ── Nəqliyyat ────────────────────────────────────────── */

const ok: HubStatus = { label: 'Aktiv', type: 'positive' }

const moreVehicles: Vehicle[] = [
  { id: 'toyota', plate: '99-KL-204', brand: 'Toyota', model: 'Corolla', status: ok, facts: [] },
  { id: 'hyundai', plate: '90-MN-517', brand: 'Hyundai', model: 'Tucson', status: ok, facts: [] },
]

const vehicleCount = preview.has('avtomobil') ? Number(preview.get('avtomobil')) : vehicles.length

export const homeVehicles = [...vehicles, ...moreVehicles].slice(0, vehicleCount)

/** Cars above this number wait behind "Daha N avtomobil". */
export const VISIBLE_VEHICLES = 2

/* ── Məşğulluq ────────────────────────────────────────── */

export const workHref = `${cabinetBase}/xidmetler/mesgulluq`

export type Employment =
  | { kind: 'worker'; places: Workplace[]; account: { amount: number; href: string } }
  | { kind: 'pensioner'; pension: { name: string; nextPayment: string; status: HubStatus; amount: number; href: string } }

const worker: Employment = { kind: 'worker', places: workplaces.slice(0, 1), account: pensionCapital }

const pensioner: Employment = {
  kind: 'pensioner',
  pension: {
    name: 'Əmək pensiyası',
    nextPayment: '05.01.2027',
    status: { label: 'Təyin edilib', type: 'positive' },
    amount: 412.3,
    href: '#',
  },
}

export const employment: Employment = preview.get('mesgulluq') === 'pensiyaci' ? pensioner : worker

/* ── Gömrük ───────────────────────────────────────────── */

export type Parcel = { id: string; shop: string; /** US dollars. */ price: number; items: number; status: HubStatus; declared: boolean; href: string }

const parcels: Parcel[] = [
  { id: 'trendyol', shop: 'Trendyol', price: 62, items: 2, status: { label: 'Bəyan edilməyib', type: 'warning' }, declared: false, href: '#' },
  { id: 'amazon', shop: 'Amazon', price: 45, items: 1, status: { label: 'Yoldadır', type: 'neutral-gray' }, declared: true, href: '#' },
]

const noParcels = preview.get('baglama') === '0'

/** Duty-free parcels of the month, US dollars. The 300 $ limit still has to be confirmed with an official source. */
export const customs = {
  limit: 300,
  used: noParcels ? 0 : 184,
  renewsOn: '01.01.2027',
  parcels: noParcels ? [] : parcels,
}

/* ── Kartların başlıqları ─────────────────────────────── */

const undeclared = customs.parcels.filter((parcel) => !parcel.declared).length
const unpaid = homes.flatMap((home) => home.bills).filter((bill) => bill.amount > 0).length

export const homeCards = {
  transport: {
    id: 'neqliyyat',
    name: 'Nəqliyyat',
    subtitle: homeVehicles.length ? `${homeVehicles.length} avtomobil` : 'Avtomobil yoxdur',
    href: catalogEntry('Nəqliyyat').href,
  },
  work: {
    id: 'mesgulluq',
    name: 'Məşğulluq',
    subtitle: employment.kind === 'worker' ? `${employment.places.length} iş yeri` : 'Pensiyaçı',
    href: workHref,
  },
  property: {
    id: 'emlak-kommunal',
    name: 'Əmlak və kommunal',
    subtitle: `${homes.length} ünvan · ${unpaid ? `${unpaid} ödənilməmiş hesab` : 'borc yoxdur'}`,
    href: catalogEntry('Kommunal').href,
  },
  customs: {
    id: 'gomruk',
    name: 'Gömrük',
    subtitle: customs.parcels.length
      ? [`${customs.parcels.length} bağlama`, undeclared > 0 && `${undeclared} bəyannamə gözləyir`].filter(Boolean).join(' · ')
      : 'Bağlama yoxdur',
    href: catalogEntry('Gömrük').href,
  },
}

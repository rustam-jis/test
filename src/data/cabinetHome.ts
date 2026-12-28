import iconPlaneTakeoff from '../assets/cabinet/icons/plane-takeoff-24.svg'
import iconUsersRound from '../assets/cabinet/icons/users-round-24.svg'
import { cabinetBase } from '../lib/cabinetPath'
import { defaultHomeState, type HomeState } from '../lib/homeState'
import { utilities, utilitiesHref } from './cabinetPayments'
import { govLogos } from './homeV2'
import { catalogEntry, familyMembers, homes, vehicles, workplaces, type Home, type HubFact, type HubStatus, type Vehicle, type Workplace } from './categoryHub'

/*
 * Ana səhifə · "Əsas məlumatlarım" (Figma module view "görünüş=ana səhifə", 451:6439; card states 485:7842).
 * Every card shows what the citizen has and one main action; details live on the Xidmətlər page.
 * Demo data for every variation in `HomeState`; replace with the cabinet API.
 */

/* ── Ailə ─────────────────────────────────────────────── */

/** Services for the family as a whole, listed under the relatives. */
export const familyServices = [
  { label: 'Ailə üzvləri haqqında arayış', icon: iconUsersRound, href: '#' },
  { label: 'Azyaşlının ölkəni tərk etməsi üçün razılıq', icon: iconPlaneTakeoff, href: '#' },
]

/** A lone relative also shows more about themself on Ana səhifə (Figma 731:9357). */
const lonePartner = familyMembers.find((member) => member.id === 'gunay')!
const loneFamily = [{ ...lonePartner, facts: [...lonePartner.facts, { label: 'Nikah tarixi', value: '18.07.2010' }] }]

/* ── Nəqliyyat ────────────────────────────────────────── */

const ok: HubStatus = { label: 'Aktiv', type: 'positive' }
const arrested: HubStatus = { label: 'Həbsdədir', type: 'negative' }

const moreVehicles: Vehicle[] = [
  { id: 'toyota', plate: '99-KL-204', brand: 'Toyota', model: 'Corolla', status: ok, facts: [] },
  { id: 'hyundai', plate: '90-MN-517', brand: 'Hyundai', model: 'Tucson', status: ok, facts: [] },
]

/* ── Məşğulluq ────────────────────────────────────────── */

export const workHref = `${cabinetBase}/xidmetler/mesgulluq`

export type Employment =
  | { kind: 'worker'; places: Array<Workplace & { contractEnds: string }> }
  | { kind: 'pensioner'; pension: { name: string; nextPayment: string; status: HubStatus; amount: number } }

const employments: Record<HomeState['work'], Employment> = {
  isleyen: { kind: 'worker', places: [{ ...workplaces[0], contractEnds: '10.06.2027' }] },
  '0': { kind: 'worker', places: [] },
  pensiyaci: {
    kind: 'pensioner',
    pension: { name: 'Əmək pensiyası', nextPayment: '05.01.2027', status: { label: 'Təyin edilib', type: 'positive' }, amount: 412.3 },
  },
}

/* ── Əmlak və kommunal ────────────────────────────────── */

const moreHomes: Home[] = [
  {
    id: 'bag',
    label: 'Bağ evi',
    address: 'Novxanı, Sahil küç. 21',
    bills: [{ id: 'azerisiq', provider: 'Azərişıq', logo: govLogos.azerisiqRibbon, meta: 'Dekabr hesabı · 25.12-dək', amount: 12.4 }],
    lastPayment: { provider: 'Azərişıq', date: '30.11.2026', amount: 9.6 },
  },
]

/* ── Gömrük ───────────────────────────────────────────── */

export type Parcel = {
  id: string
  shop: string
  /** US dollars. */
  price: number
  items: number
  status: HubStatus
  declared: boolean
  href: string
  /** Tracking facts, shown on Ana səhifə when this is the only parcel. */
  facts: HubFact[]
}

const onTheWay: HubStatus = { label: 'Yoldadır', type: 'neutral-gray' }

const allParcels: Parcel[] = [
  { id: 'trendyol', shop: 'Trendyol', price: 62, items: 2, status: { label: 'Bəyan edilməyib', type: 'warning' }, declared: false, href: '#', facts: [
    { label: 'İzləmə kodu', value: 'TY4823019956', copy: true },
    { label: 'Çəki', value: '0,8 kq' },
    { label: 'Anbara çatıb', value: '26.12.2026' },
  ] },
  { id: 'amazon', shop: 'Amazon', price: 45, items: 1, status: onTheWay, declared: true, href: '#', facts: [] },
  { id: 'ebay', shop: 'eBay', price: 28, items: 1, status: onTheWay, declared: true, href: '#', facts: [] },
  { id: 'iherb', shop: 'iHerb', price: 19, items: 3, status: onTheWay, declared: true, href: '#', facts: [] },
]

/* ── Kartların məlumatı ───────────────────────────────── */

/** Everything the cards show in one variation. */
export function homeView(state: HomeState) {
  // Only what needs attention gets a lozenge; a car in order has none.
  const cars = [...vehicles, ...moreVehicles].slice(0, Number(state.cars)).map((car, i) => ({
    ...car,
    alert: i === 0 ? (state.arrest === 'var' ? arrested : undefined) : car.alert,
  }))

  const family = state.family === '1' ? loneFamily : familyMembers

  const employment = employments[state.work]

  const ownHomes = [...homes, ...moreHomes].slice(0, Number(state.homes)).map((home) => ({
    ...home,
    unpaid: state.debts === 'var' ? home.bills.filter((bill) => bill.amount > 0) : [],
  }))
  const unpaid = ownHomes.flatMap((home) => home.unpaid)
  const debts = unpaid.length ? `${unpaid.length} ödənilməmiş hesab` : 'borc yoxdur'

  // What is due to each provider, for all homes together.
  const utilityDues = utilities.map((provider) => {
    const due = unpaid.filter((bill) => bill.id === provider.id)
    return { ...provider, bills: due.length, amount: due.reduce((sum, bill) => sum + bill.amount, 0) }
  })

  const parcels = allParcels.slice(0, Number(state.parcels))
  const undeclared = parcels.filter((parcel) => !parcel.declared).length
  // Duty-free parcels of the month, US dollars. The 300 $ limit still has to be confirmed with an official source.
  const customs = { limit: 300, used: parcels.length ? 184 : 0, renewsOn: '01.01.2027', parcels }

  return {
    family,
    cars,
    employment,
    homes: ownHomes,
    utilityDues,
    customs,
    cards: {
      family: { subtitle: `${family.length} ailə üzvü` },
      transport: {
        id: 'neqliyyat',
        name: 'Nəqliyyat',
        subtitle: cars.length ? `${cars.length} avtomobil` : 'Avtomobil yoxdur',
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
        subtitle: ownHomes.length ? `${ownHomes.length} ünvan · ${debts}` : 'Ünvan yoxdur',
        href: catalogEntry('Kommunal').href,
      },
      utilities: {
        id: 'kommunal',
        name: 'Kommunal',
        subtitle: `${utilityDues.length} təminatçı · ${debts}`,
        href: utilitiesHref,
      },
      customs: {
        id: 'gomruk',
        name: 'Gömrük',
        subtitle: parcels.length
          ? [`${parcels.length} bağlama`, undeclared > 0 && `${undeclared} bəyannamə gözləyir`].filter(Boolean).join(' · ')
          : 'Bağlama yoxdur',
        href: catalogEntry('Gömrük').href,
      },
    },
  }
}

export type HomeView = ReturnType<typeof homeView>

/** The titles of the usual variation, for the same categories on the Xidmətlər page. */
export const homeCards = homeView(defaultHomeState).cards

import type { LogoLayer } from '../components/Avatar/Avatar'
import type { LozengeType } from '../components/Lozenge/Lozenge'
import { cabinetBase } from '../lib/cabinetPath'
import { catalogCategories, type CategoryWithServices } from './catalog'
import { govLogos } from './homeV2'

import photoElgun from '../assets/cabinet/people/elgun.jpg'
import photoGunay from '../assets/cabinet/people/gunay.jpg'
import photoAylin from '../assets/cabinet/people/aylin.jpg'
import photoNazile from '../assets/cabinet/people/nazile.jpg'
import photoRauf from '../assets/cabinet/people/rauf.jpg'
import iconBookHeart from '../assets/cabinet/icons/book-heart-24.svg'
import iconFileText from '../assets/cabinet/icons/file-text-24.svg'
import iconIdCard from '../assets/cabinet/icons/id-card-24.svg'
import iconMedal from '../assets/cabinet/icons/medal-24.svg'
import iconPillBottle from '../assets/cabinet/icons/pill-bottle-24.svg'
import iconUsersRound from '../assets/cabinet/icons/users-round-24.svg'

/*
 * Məlumat və xidmətlər — the citizen's own data and services, grouped by category.
 * Content follows the mobile app's category files (Ailə, Nəqliyyat, Məşğulluq, Kommunal): pick an object
 * (relative, car, workplace, home), see its state, act on it. Demo data; replace with the cabinet API.
 */

/* ── Bildiriş (shown inside the object it belongs to) ──── */

export type HubNotice = {
  /** negative — a restriction is already in force; warning — the citizen has to act. */
  tone: 'negative' | 'warning'
  text: string
  action: { label: string; href: string }
}

export type HubFact = { label: string; value: string; /** Shows a copy button next to the value. */ copy?: boolean }

/* ── Ailə ─────────────────────────────────────────────── */

export type FamilyMember = {
  id: string
  firstName: string
  relation: string
  /** Without a photo the avatar shows the initials. */
  photo?: string
  initials: string
  facts: HubFact[]
  notice?: HubNotice
  links: Array<{ label: string; icon: string; href: string }>
}

export const familyMembers: FamilyMember[] = [
  {
    id: 'elgun',
    firstName: 'Elgün',
    relation: 'Övlad',
    photo: photoElgun,
    initials: 'EM',
    facts: [
      { label: 'Doğum tarixi', value: '10.06.2008' },
      { label: 'FİN', value: '7KD2M4A', copy: true },
    ],
    notice: { tone: 'warning', text: 'Elgünün hərbi çağırışı var', action: { label: 'Ətraflı', href: '#' } },
    links: [
      { label: 'İlkin hərbi qeydiyyat', icon: iconMedal, href: '#' },
      { label: 'Şəxsiyyət vəsiqəsi', icon: iconIdCard, href: '#' },
      { label: 'Laborator analiz nəticələri', icon: iconPillBottle, href: '#' },
    ],
  },
  {
    id: 'gunay',
    firstName: 'Günay',
    relation: 'Həyat yoldaşı',
    photo: photoGunay,
    initials: 'GM',
    facts: [
      { label: 'Doğum tarixi', value: '24.03.1986' },
      { label: 'FİN', value: '2RT8C1E', copy: true },
    ],
    links: [
      { label: 'Nikah haqqında şəhadətnamə', icon: iconBookHeart, href: '#' },
      { label: 'Ailə üzvləri haqqında arayış', icon: iconUsersRound, href: '#' },
      { label: 'Adına etibarnamə ver', icon: iconFileText, href: '#' },
    ],
  },
  {
    id: 'nazile',
    firstName: 'Nazilə',
    relation: 'Ana',
    photo: photoNazile,
    initials: 'NM',
    facts: [
      { label: 'Doğum tarixi', value: '02.11.1958' },
      { label: 'FİN', value: '1ZQ5H9B', copy: true },
    ],
    links: [
      { label: 'Doğum haqqında şəhadətnamə', icon: iconIdCard, href: '#' },
      { label: 'Ailə üzvləri haqqında arayış', icon: iconUsersRound, href: '#' },
      { label: 'Adına etibarnamə ver', icon: iconFileText, href: '#' },
    ],
  },
  {
    id: 'aylin',
    firstName: 'Aylin',
    relation: 'Övlad',
    photo: photoAylin,
    initials: 'AM',
    facts: [
      { label: 'Doğum tarixi', value: '19.09.2014' },
      { label: 'FİN', value: '6LP3W8D', copy: true },
    ],
    links: [
      { label: 'Şəxsiyyət vəsiqəsi', icon: iconIdCard, href: '#' },
      { label: 'Laborator analiz nəticələri', icon: iconPillBottle, href: '#' },
    ],
  },
  {
    id: 'rauf',
    firstName: 'Rauf',
    relation: 'Ata',
    photo: photoRauf,
    initials: 'RM',
    facts: [
      { label: 'Doğum tarixi', value: '05.07.1955' },
      { label: 'FİN', value: '3XN7V5J', copy: true },
    ],
    links: [
      { label: 'Ailə üzvləri haqqında arayış', icon: iconUsersRound, href: '#' },
      { label: 'Adına etibarnamə ver', icon: iconFileText, href: '#' },
    ],
  },
]

/* ── Nəqliyyat ────────────────────────────────────────── */

export type HubStatus = { label: string; type: LozengeType }

export type Vehicle = {
  id: string
  plate: string
  brand: string
  model: string
  status: HubStatus
  /** The most urgent thing about the car, for its one-line row on Ana səhifə; `status` when omitted. */
  alert?: HubStatus
  facts: HubFact[]
  notice?: HubNotice
}

export const vehicles: Vehicle[] = [
  {
    id: 'mercedes',
    plate: '77-UD-365',
    brand: 'Mercedes Benz',
    model: 'E-Class 220i',
    status: { label: 'Həbsdədir', type: 'negative' },
    facts: [
      { label: 'Texpasport', value: 'GH978090', copy: true },
      { label: 'Texniki baxış', value: '14.03.2027' },
      { label: 'Sığorta', value: '02.09.2027' },
    ],
    notice: { tone: 'negative', text: 'Avtomobilə həbs qoyulub', action: { label: 'Ödəniş et', href: '#' } },
  },
  {
    id: 'bmw',
    plate: '10-AB-123',
    brand: 'BMW',
    model: '330i',
    status: { label: 'Sürüş icazəsi verilib', type: 'neutral-gray' },
    alert: { label: 'Sığorta: 12 gün', type: 'warning' },
    facts: [
      { label: 'Texpasport', value: 'GH978145', copy: true },
      { label: 'Texniki baxış', value: '21.05.2027' },
      { label: 'Sığorta', value: '28.12.2026' },
    ],
    notice: { tone: 'warning', text: 'İcbari sığorta 12 günə bitir', action: { label: 'Sığorta al', href: '#' } },
  },
]

/** Penalty points belong to the driver, not to one car. The unpaid fine is the one in "Ödəniş borcları". */
export const trafficPolice = { points: 5, maxPoints: 20, unpaidFines: 1, amount: 80, href: '#' }

/* ── Məşğulluq ────────────────────────────────────────── */

export type Workplace = {
  id: string
  /** Short name for the selector. */
  tab: string
  employer: string
  position: string
  status: HubStatus
  facts: HubFact[]
  notice?: HubNotice
}

export const workplaces: Workplace[] = [
  {
    id: 'kapital',
    tab: 'Əsas iş yeri',
    employer: 'Kapital Bank ASC',
    position: 'İnsan resursları üzrə baş mütəxəssis',
    status: { label: 'Qüvvədədir', type: 'positive' },
    facts: [
      { label: 'İş stajı', value: '2 il 3 ay' },
      { label: 'Müqavilə bitir', value: '10.06.2027' },
    ],
    notice: { tone: 'warning', text: 'Yeni müqavilə imza gözləyir', action: { label: 'İmzala', href: `${cabinetBase}/xidmetler/mesgulluq/m-114900` } },
  },
  {
    id: 'studiya',
    tab: 'Əlavə iş yeri',
    employer: 'Dizayn Studiyası MMC',
    position: 'Məsləhətçi',
    status: { label: 'Qüvvədədir', type: 'positive' },
    facts: [
      { label: 'İş stajı', value: '8 ay' },
      { label: 'Müqavilə bitir', value: 'Müddətsiz' },
    ],
  },
]

/** Fərdi şəxsi hesab — pension capital, hidden until the citizen asks to see it. */
export const pensionCapital = { amount: 15390.32, href: '#' }

/* ── Kommunal ─────────────────────────────────────────── */

export type UtilityBill = {
  id: string
  provider: string
  logo: LogoLayer
  meta: string
  /** 0 — nothing to pay. */
  amount: number
}

export type Home = {
  id: string
  label: string
  address: string
  bills: UtilityBill[]
  lastPayment: { provider: string; date: string; amount: number }
  /** Daşınmaz əmlakın dövlət reyestrindən çıxarış — shown on Ana səhifə when this is the only home. */
  extract?: HubFact[]
}

export const homes: Home[] = [
  {
    id: 'menzil',
    label: 'Mənzil',
    address: 'Nizami küç. 12',
    bills: [
      { id: 'azeriqaz', provider: 'Azəriqaz', logo: govLogos.azeriqaz, meta: 'Borc · 1234567890', amount: 34 },
      { id: 'azerisiq', provider: 'Azərişıq', logo: govLogos.azerisiqRibbon, meta: 'Dekabr hesabı · 25.12-dək', amount: 28.5 },
      { id: 'adsea', provider: 'ADSEA (su)', logo: govLogos.azersu, meta: '2200145678', amount: 0 },
    ],
    lastPayment: { provider: 'ADSEA', date: '02.12.2026', amount: 12.8 },
    extract: [
      { label: 'Reyestr nömrəsi', value: '1000-2003-4517', copy: true },
      { label: 'Ümumi sahə', value: '86,4 m²' },
      { label: 'Mülkiyyət', value: 'Şəxsi · 1/1 pay' },
      { label: 'Çıxarış tarixi', value: '14.02.2019' },
    ],
  },
  {
    id: 'ferdi',
    label: 'Fərdi ev',
    address: 'Mərdəkan, Yesenin küç. 8',
    bills: [
      { id: 'azerisiq', provider: 'Azərişıq', logo: govLogos.azerisiqRibbon, meta: 'Dekabr hesabı · 25.12-dək', amount: 35 },
      { id: 'azeriqaz', provider: 'Azəriqaz', logo: govLogos.azeriqaz, meta: '1234509876', amount: 0 },
      { id: 'adsea', provider: 'ADSEA (su)', logo: govLogos.azersu, meta: '2200198321', amount: 0 },
    ],
    lastPayment: { provider: 'Azəriqaz', date: '28.11.2026', amount: 45 },
  },
]

/* ── Böyük kartlar və qapalı kateqoriyalar ─────────────── */

export type LargeCategoryId = 'aile' | 'neqliyyat' | 'mesgulluq' | 'kommunal'

type LargeCategory = { id: LargeCategoryId; name: string; subtitle: string; notices: number }

const countNotices = (items: Array<{ notice?: HubNotice }>) => items.filter((item) => item.notice).length
const debts = homes.flatMap((home) => home.bills).filter((bill) => bill.amount > 0)

/** Base order = importance when nothing is happening. */
const largeByDefault: LargeCategory[] = [
  { id: 'aile', name: 'Ailə', subtitle: `${familyMembers.length} ailə üzvü`, notices: countNotices(familyMembers) },
  { id: 'neqliyyat', name: 'Nəqliyyat', subtitle: `${vehicles.length} avtomobil`, notices: countNotices(vehicles) },
  { id: 'mesgulluq', name: 'Məşğulluq', subtitle: `${workplaces.length} iş yeri`, notices: countNotices(workplaces) },
  { id: 'kommunal', name: 'Kommunal', subtitle: `${homes.length} ünvan · ${debts.length} ödənilməmiş hesab`, notices: 0 },
]

export type SmallCategory = {
  id: string
  /** Name in the Home catalogue (illustration, tint, description, service count come from there). */
  name: string
  /** Shorter label for the tile. */
  label?: string
  /** What the citizen has here; without it the tile shows the number of services. */
  status?: string
  /** Something new since the last visit. */
  badge?: string
  /** Its page in the cabinet; without it the card keeps the catalogue link. */
  href?: string
  services: string[]
}

const smallByDefault: SmallCategory[] = [
  {
    id: 'sexsi',
    name: 'Şəxsi',
    status: '6 sənəd',
    badge: '2 yeni',
    services: ['Şəxsiyyət vəsiqəsinin verilməsi', 'Ümumvətəndaş pasportu', 'Yaşayış yeri haqqında arayış', 'Məhkumluq haqqında arayış'],
  },
  {
    id: 'emlak',
    name: 'Əmlak',
    status: '2 daşınmaz əmlak',
    services: ['Daşınmaz əmlak üzrə çıxarış', 'Mülkiyyət hüququnun qeydiyyatı', 'Əmlakın icbari sığortası', 'Kirayə müqaviləsi'],
  },
  {
    id: 'saglamliq',
    name: 'Sağlamlıq',
    status: 'Qəbul: 18.12.2026',
    services: ['Həkim qəbuluna yazılma', 'E-reseptlərim', 'Laborator analiz nəticələri', 'Peyvənd məlumatları'],
  },
  {
    id: 'tehsil',
    name: 'Təhsil',
    status: '1 diplom',
    services: ['Təhsil sənədlərim', 'Məktəbə qəbul', 'Tələbə bileti', 'Xarici diplomun tanınması'],
  },
  {
    id: 'rabite',
    name: 'Rabitə',
    status: '2 mobil nömrə',
    services: ['Mobil nömrələrim', 'Nömrənin digər operatora keçirilməsi', 'İnternet abunəliyi', 'Poçt göndərişinin izlənməsi'],
  },
  {
    id: 'sosial',
    name: 'Sosial müdafiə və təminat',
    label: 'Sosial',
    services: ['Ünvanlı sosial yardım', 'Uşaq müavinəti', 'Əlilliyin təyin edilməsi', 'Sosial ödənişlərim'],
  },
  {
    id: 'notariat',
    name: 'Notariat',
    status: '1 etibarnamə',
    services: ['Etibarnamələrim', 'Vərəsəlik işi', 'Sənədin həqiqiliyinin yoxlanılması', 'Notariusa növbə'],
  },
  {
    id: 'herbi',
    name: 'Hərbi',
    services: ['Hərbi qeydiyyat məlumatı', 'Hərbi xidmət haqqında arayış', 'Çağırışdan möhlət', 'Hərbi bilet'],
  },
  {
    id: 'gomruk',
    name: 'Gömrük',
    services: ['Sadələşdirilmiş bəyannamə', 'Gömrük rüsumunun hesablanması', 'Bağlamaların izlənməsi', 'Avtomobilin gömrük rəsmiləşdirilməsi'],
  },
  {
    id: 'miqrasiya',
    name: 'Miqrasiya',
    services: ['Yaşayış icazəsi', 'İş icazəsi', 'Olduğu yer üzrə qeydiyyat', 'Viza müddətinin uzadılması'],
  },
]

/** Categories with something to act on come first; the rest keep their base order (the sort is stable). */
const byUrgency = <T>(items: T[], isUrgent: (item: T) => boolean): T[] =>
  [...items].sort((a, b) => Number(isUrgent(b)) - Number(isUrgent(a)))

/** A category of the Home catalogue by its name. */
export const catalogEntry = (name: string): CategoryWithServices => {
  const entry = catalogCategories.find((category) => category.name === name)
  if (!entry) throw new Error(`No catalog category: ${name}`)
  return entry
}

export const largeCategories = byUrgency(largeByDefault, (category) => category.notices > 0).map((category) => {
  const { layers, tint, href, description, count } = catalogEntry(category.name)
  return { ...category, layers, tint, href, description, count }
})

export const smallCategories = byUrgency(smallByDefault, (category) => Boolean(category.badge)).map((category) => {
  const { layers, tint, href, description, count } = catalogEntry(category.name)
  return { ...category, label: category.label ?? category.name, layers, tint, href, description, count }
})

export type LargeCategoryEntry = (typeof largeCategories)[number]
export type SmallCategoryEntry = (typeof smallCategories)[number]

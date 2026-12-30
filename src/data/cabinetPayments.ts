import type { LogoLayer } from '../components/Avatar/Avatar'
import iconBank from '../assets/cabinet/icons/landmark-24.svg'
import iconHeart from '../assets/cabinet/icons/hand-heart-24.svg'
import iconBulb from '../assets/cabinet/icons/lightbulb-24.svg'
import iconCar from '../assets/cabinet/icons/car-front-24.svg'
import iconCard from '../assets/cabinet/icons/credit-card-24.svg'
import iconCap from '../assets/cabinet/icons/graduation-cap-24.svg'
import iconReceipt from '../assets/cabinet/icons/receipt-text-24.svg'
import iconWifi from '../assets/cabinet/icons/wifi-24.svg'
import iconPhone from '../assets/cabinet/icons/smartphone-24.svg'
import iconUmbrella from '../assets/cabinet/icons/umbrella-24.svg'
import iconCarSide from '../assets/cabinet/icons/car-24.svg'
import iconPill from '../assets/cabinet/icons/pill-bottle-24.svg'
import iconBuilding from '../assets/cabinet/icons/building-2-24.svg'
import iconUsers from '../assets/cabinet/icons/users-round-24.svg'
import iconPackage from '../assets/cabinet/icons/package-24.svg'
import iconScale from '../assets/cabinet/icons/scale-24.svg'
import iconStamp from '../assets/cabinet/icons/stamp-24.svg'
import iconCaptions from '../assets/cabinet/icons/captions-24.svg'
import iconPlane from '../assets/cabinet/icons/plane-takeoff-24.svg'
import iconWallet from '../assets/cabinet/icons/wallet-minimal-24.svg'
import { cabinetBase } from '../lib/cabinetPath'
import { aynaEmblem } from './cabinet'
import { govLogos } from './homeV2'

/* Kabinet · Ödənişlər (Figma 300:87527, after the mobile app's Ödənişlər 1096:50651). */

export const paymentsHref = `${cabinetBase}/odenisler`
export const templatesHref = `${paymentsHref}/sablonlar`
export const utilitiesHref = `${paymentsHref}/kommunal`
export const paidHistoryHref = `${paymentsHref}/tarixce`
export const cardsHref = `${paymentsHref}/kartlar`
/** Dəstək mərkəzi has no page yet. */
export const supportHref = '#'

/** A payee's mark: a government logo, or initials for an operator without one in the kit. */
export type Payee = { logo?: LogoLayer; initials?: string }

const qaz: Payee = { logo: govLogos.azeriqaz }
const isiq: Payee = { logo: govLogos.azerisiqRibbon }
const su: Payee = { logo: govLogos.azersu }
const din: Payee = { logo: govLogos.din }
const ayna: Payee = { logo: aynaEmblem }
const azercell: Payee = { initials: 'AZ' }

export type Template = Payee & {
  id: string
  name: string
  group: string
  title: string
  number: string
  debt?: number
  /** Kommunal: the provider it pays, in `utilities`. */
  utility?: string
}

/** Şablonlarım — short name for the strip, full title for the Şablonlar page. */
export const templates: Template[] = [
  { id: 'qaz', name: 'Azəriqaz', title: 'Azəriqaz, Mənzil', group: 'Kommunal', number: '1234567890', debt: 34, utility: 'azeriqaz', ...qaz },
  { id: 'dyp', name: 'DYP cəriməsi', title: 'DYP cəriməsi', group: 'Digər', number: '10-AB-123', debt: 80, ...din },
  { id: 'isiq', name: 'Azərişıq', title: 'Azərişıq, Mənzil', group: 'Kommunal', number: '9876543210', utility: 'azerisiq', ...isiq },
  { id: 'su', name: 'Azərsu', title: 'Azərsu, Mənzil', group: 'Kommunal', number: '5550123400', utility: 'azersu', ...su },
  { id: 'ayna', name: 'AYNA cəriməsi', title: 'AYNA cəriməsi', group: 'Digər', number: 'AZ-2026-0451', ...ayna },
  { id: 'azercell', name: 'Azərcell', title: 'Azərcell', group: 'Mobil', number: '+994 50 123 45 67', ...azercell },
]

/** Where a template is paid: Kommunal ones open the payment with the subscriber filled in; the rest have no page yet. */
export const templateHref = (template: Template) => (template.utility ? `${utilitiesHref}/${template.utility}?sablon=${template.id}` : '#')

export const templateGroups = ['Kommunal', 'Mobil', 'Digər']

export type PaymentCategory = {
  id: string
  label: string
  /** Who you can pay there, as people know them. */
  providers: string
  count: string
  icon: string
  /** Accent of the outline icon; its tint sits behind it. */
  accent: 'orange' | 'green' | 'cyan' | 'blue' | 'teal' | 'red' | 'purple' | 'magenta'
  href: string
}

/** One card per category (after the guest Ödənişlər catalog): icon on its accent tint, name, providers, how many. */
export const paymentCategories: PaymentCategory[] = [
  { id: 'kommunal', label: 'Kommunal', providers: 'Qaz, işıq, su, istilik', count: '4 təminatçı', icon: iconBulb, accent: 'orange', href: utilitiesHref },
  { id: 'mobil', label: 'Mobil operatorlar', providers: 'Azercell, Bakcell, Nar', count: '3 operator', icon: iconPhone, accent: 'green', href: '#' },
  { id: 'internet', label: 'İnternet və TV', providers: 'Ev interneti, IPTV, kabel TV', count: '6 provayder', icon: iconWifi, accent: 'cyan', href: '#' },
  { id: 'dovlet', label: 'Dövlət rüsumları', providers: 'Notariat, konsulluq, sənədlər', count: '14 rüsum', icon: iconBank, accent: 'blue', href: '#' },
  { id: 'vergiler', label: 'Vergilər', providers: 'Əmlak, torpaq, sadələşdirilmiş', count: '5 vergi', icon: iconReceipt, accent: 'teal', href: '#' },
  { id: 'cerimeler', label: 'Cərimələr', providers: 'DYP, AYNA, parklanma', count: '3 qurum', icon: iconCar, accent: 'red', href: '#' },
  { id: 'bank', label: 'Bank və kreditlər', providers: 'Kredit və kart borcu', count: '12 bank', icon: iconCard, accent: 'purple', href: '#' },
  { id: 'tehsil', label: 'Təhsil', providers: 'Universitet, kurs, imtahan', count: '9 qurum', icon: iconCap, accent: 'blue', href: '#' },
  { id: 'iane', label: 'İanə', providers: 'Fondlar və xeyriyyə', count: '7 fond', icon: iconHeart, accent: 'magenta', href: '#' },
  { id: 'sigorta', label: 'Sığorta', providers: 'Avtomobil, əmlak, həyat', count: '8 şirkət', icon: iconUmbrella, accent: 'teal', href: '#' },
  { id: 'neqliyyat', label: 'Nəqliyyat', providers: 'BakıKart, ödənişli yollar', count: '4 xidmət', icon: iconCarSide, accent: 'cyan', href: '#' },
  { id: 'sehiyye', label: 'Səhiyyə', providers: 'Klinikalar, tibbi sığorta', count: '11 qurum', icon: iconPill, accent: 'red', href: '#' },
]

/** The rest, as small cards under the main twelve: icon, name and how many. */
export const morePaymentCategories: PaymentCategory[] = [
  { id: 'mtk', label: 'MTK', providers: 'Yaşayış kompleksləri, xidmət haqqı', count: '16 kompleks', icon: iconBuilding, accent: 'orange', href: '#' },
  { id: 'sosial', label: 'Sosial sığorta', providers: 'DSMF, könüllü ödəmə', count: '2 ödəniş', icon: iconUsers, accent: 'green', href: '#' },
  { id: 'gomruk', label: 'Gömrük', providers: 'Bağlama və gömrük rüsumu', count: '3 rüsum', icon: iconPackage, accent: 'orange', href: '#' },
  { id: 'mehkeme', label: 'Məhkəmə', providers: 'Məhkəmə rüsumları', count: '6 rüsum', icon: iconScale, accent: 'purple', href: '#' },
  { id: 'notariat', label: 'Notariat', providers: 'Notarial hərəkətlər', count: '9 xidmət', icon: iconStamp, accent: 'blue', href: '#' },
  { id: 'abunelik', label: 'Abunəliklər', providers: 'Onlayn TV, musiqi, kitab', count: '10 xidmət', icon: iconCaptions, accent: 'magenta', href: '#' },
  { id: 'turizm', label: 'Səyahət', providers: 'Aviabilet, tur, otel', count: '7 şirkət', icon: iconPlane, accent: 'cyan', href: '#' },
  { id: 'e-pul', label: 'Pul kisələri', providers: 'e-pul, m10, Portmanat', count: '5 kisə', icon: iconWallet, accent: 'green', href: '#' },
]

export type Utility = Payee & {
  id: string
  name: string
  kind: string
  /** Under the name on the payment page. */
  service: string
  icon?: string
  /** Ways to name the payer; the first is chosen at the start. */
  identifications: Identification[]
}

/** `kind`: an abonent kodu is on the bill, a müraciət nömrəsi is not. */
export type Identification = { id: string; label: string; field: string; kind: 'kod' | 'muraciet'; tariff: string }

const code: Identification = { id: 'kod', label: 'Abonent kodu', field: 'Abonent kodu', kind: 'kod', tariff: 'Əhali' }
const household: Identification = { ...code, id: 'ehali', label: 'Abonent kodu (əhali)' }
const business: Identification = { ...code, id: 'qeyri-ehali', label: 'Abonent kodu (qeyri-əhali)', tariff: 'Qeyri-əhali' }
const request: Identification = { id: 'muraciet', label: 'Müraciət nömrəsi', field: 'Müraciət nömrəsi', kind: 'muraciet', tariff: 'Əhali' }

export const utilities: Utility[] = [
  { id: 'azeriqaz', name: 'Azəriqaz İB', kind: 'Təbii qaz · Əhali və qeyri-əhali', service: 'Təbii qaz', identifications: [household, business], ...qaz },
  { id: 'azerisiq', name: 'Azərişıq ASC', kind: 'Elektrik enerjisi', service: 'Elektrik enerjisi', identifications: [household, business, request], ...isiq },
  { id: 'azersu', name: 'Azərsu ASC', kind: 'Su təchizatı və kanalizasiya', service: 'Su təchizatı', identifications: [code], ...su },
  { id: 'istilik', name: 'Azəristiliktəchizat ASC', kind: 'İstilik təchizatı', service: 'İstilik təchizatı', identifications: [code], ...qaz },
  { id: 'menzil', name: 'Mənzil-kommunal xidmətləri', kind: 'Lift, xidmət haqqı, MTK', service: 'Lift, xidmət haqqı, MTK', identifications: [code], icon: iconBuilding },
]

export type Subscriber = { code: string; name: string; address: string; tariff: string; debt: number }

export const CODE_LENGTH = 10

export const MIN_AMOUNT = 0.01
export const MAX_AMOUNT = 5000

/** One digit wrong, or two neighbours swapped. */
export function isSlip(typed: string, real: string) {
  if (typed.length !== real.length) return false
  const wrong = [...real].flatMap((digit, i) => (digit === typed[i] ? [] : [i]))
  const [a, b] = wrong
  return wrong.length === 1 || (wrong.length === 2 && b === a + 1 && typed[a] === real[b] && typed[b] === real[a])
}

/** Demo answer of the provider: any 10-digit number is found, except all zeros and a slip in a saved code. Replace with the provider's API. */
export function findSubscriber(number: string, { tariff }: Identification, debt = 0): Subscriber | null {
  if (number.length !== CODE_LENGTH || /^0+$/.test(number) || templates.some((item) => isSlip(number, item.number))) return null
  return { code: number, name: 'Namiq M.', address: subscriberAddress, tariff, debt }
}

export const subscriberAddress = 'Bakı ş., Nəsimi r-nu'

/** `template`: what "Təkrar ödə" opens. */
export type Payment = Payee & { template?: string; id: string; name: string; date: string; time: string; amount: number; rrn: string; card: string }

/** Tarixçə — newest first, grouped by day. */
export const payments: Payment[] = [
  { id: 'p5', template: 'isiq', name: 'Azərişıq', date: '12 dekabr 2026', time: '21:00', amount: 18.3, rrn: '6345120987', card: 'Leobank **7789', ...isiq },
  { id: 'p4', name: 'AYNA cəriməsi', date: '12 dekabr 2026', time: '15:40', amount: 18, rrn: '1234567890', card: 'Leobank **7789', ...ayna },
  { id: 'p3', template: 'qaz', name: 'Azəriqaz', date: '02 noyabr 2026', time: '10:20', amount: 24.6, rrn: '5521098734', card: 'Birbank **4938', ...qaz },
  { id: 'p2', template: 'su', name: 'Azərsu', date: '02 noyabr 2026', time: '09:05', amount: 6.1, rrn: '4410987123', card: 'Birbank **4938', ...su },
  { id: 'p1', name: 'Azərcell', date: '02 noyabr 2026', time: '08:30', amount: 10, rrn: '3309876012', card: 'Yelobank **5312', ...azercell },
]

export type BankCard = { id: string; bank: string; last4: string; color: string }

export const newCardColor = 'linear-gradient(144deg, #9ac2ff -7%, #2d7ffa 103%)'

export const bankCards: BankCard[] = [
  { id: 'leo', bank: 'Leobank', last4: '7789', color: '#1c1c1c' },
  { id: 'bir', bank: 'Birbank', last4: '4938', color: '#ed3333' },
  { id: 'yelo', bank: 'Yelobank', last4: '5312', color: '#f2cc1a' },
]

/** "Əsas kart" on the payment page (Figma 704:3446). */
export const mainCard: BankCard = { id: 'esas', bank: 'Birbank Cashback', last4: '5678', color: newCardColor }

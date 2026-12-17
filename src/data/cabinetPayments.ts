import type { LogoLayer } from '../components/Avatar/Avatar'
import iconBank from '../assets/cabinet/icons/landmark-24.svg'
import iconBook from '../assets/cabinet/icons/book-open-check-24.svg'
import iconBuilding from '../assets/cabinet/icons/building-2-24.svg'
import iconHeart from '../assets/cabinet/icons/hand-heart-24.svg'
import iconBulb from '../assets/cabinet/icons/lightbulb-24.svg'
import iconShield from '../assets/cabinet/icons/shield-alert-24.svg'
import iconPhone from '../assets/cabinet/icons/smartphone-24.svg'
import { cabinetBase } from '../lib/cabinetPath'
import { aynaEmblem } from './cabinet'
import { govLogos } from './homeV2'

/* Kabinet · Ödənişlər (Figma 300:87527, after the mobile app's Ödənişlər 1096:50651). */

export const paymentsHref = `${cabinetBase}/odenisler`
export const templatesHref = `${paymentsHref}/sablonlar`
export const utilitiesHref = `${paymentsHref}/kommunal`

/** A payee's mark: a government logo, or initials for an operator without one in the kit. */
export type Payee = { logo?: LogoLayer; initials?: string }

const qaz: Payee = { logo: govLogos.azeriqaz }
const isiq: Payee = { logo: govLogos.azerisiq }
const su: Payee = { logo: govLogos.azersu }
const din: Payee = { logo: govLogos.din }
const ayna: Payee = { logo: aynaEmblem }
const azercell: Payee = { initials: 'AZ' }

export type PaymentTab = 'odenisler' | 'tarixce' | 'kartlar'

export const paymentTabs: { id: PaymentTab; label: string }[] = [
  { id: 'odenisler', label: 'Ödənişlər' },
  { id: 'tarixce', label: 'Tarixçə' },
  { id: 'kartlar', label: 'Kartlarım' },
]

export type Template = Payee & { id: string; name: string; group: string; title: string; number: string; debt?: number }

/** Şablonlarım — short name for the strip, full title for the Şablonlar page. */
export const templates: Template[] = [
  { id: 'qaz', name: 'Azəriqaz', title: 'Azəriqaz, Mənzil', group: 'Kommunal', number: '1234567890', debt: 34, ...qaz },
  { id: 'dyp', name: 'DYP cəriməsi', title: 'DYP cəriməsi', group: 'Digər', number: '10-AB-123', debt: 80, ...din },
  { id: 'isiq', name: 'Azərişıq', title: 'Azərişıq, Mənzil', group: 'Kommunal', number: '9876543210', ...isiq },
  { id: 'su', name: 'Azərsu', title: 'Azərsu, Mənzil', group: 'Kommunal', number: '5550123400', ...su },
  { id: 'ayna', name: 'AYNA cəriməsi', title: 'AYNA cəriməsi', group: 'Digər', number: 'AZ-2026-0451', ...ayna },
  { id: 'azercell', name: 'Azərcell', title: 'Azərcell', group: 'Mobil', number: '+994 50 123 45 67', ...azercell },
]

export const templateGroups = ['Kommunal', 'Mobil', 'Digər']

export const paymentCategories = [
  { id: 'kommunal', label: 'Kommunal', icon: iconBulb, href: utilitiesHref },
  { id: 'mobil', label: 'Mobil', icon: iconPhone, href: '#' },
  { id: 'dovlet', label: 'Dövlət', icon: iconBuilding, href: '#' },
  { id: 'cerimeler', label: 'Cərimələr', icon: iconShield, href: '#' },
  { id: 'iane', label: 'İanə', icon: iconHeart, href: '#' },
  { id: 'bank', label: 'Bank', icon: iconBank, href: '#' },
  { id: 'tehsil', label: 'Təhsil', icon: iconBook, href: '#' },
]

export const utilities: (Payee & { id: string; name: string })[] = [
  { id: 'azerisiq', name: 'Azərişıq', ...isiq },
  { id: 'azeriqaz', name: 'Azəriqaz İB', ...qaz },
  { id: 'adsea', name: 'ADSEA (Su xidmətləri)', ...su },
  { id: 'istilik', name: 'Azəristiliktəchizat', ...qaz },
]

export type Payment = Payee & { id: string; name: string; date: string; time: string; amount: number; rrn: string; card: string }

/** Tarixçə — newest first, grouped by day. */
export const payments: Payment[] = [
  { id: 'p5', name: 'Azərişıq', date: '12 dekabr 2026', time: '21:00', amount: 18.3, rrn: '6345120987', card: 'Leobank **7789', ...isiq },
  { id: 'p4', name: 'AYNA cəriməsi', date: '12 dekabr 2026', time: '15:40', amount: 18, rrn: '1234567890', card: 'Leobank **7789', ...ayna },
  { id: 'p3', name: 'Azəriqaz', date: '02 noyabr 2026', time: '10:20', amount: 24.6, rrn: '5521098734', card: 'Birbank **4938', ...qaz },
  { id: 'p2', name: 'Azərsu', date: '02 noyabr 2026', time: '09:05', amount: 6.1, rrn: '4410987123', card: 'Birbank **4938', ...su },
  { id: 'p1', name: 'Azərcell', date: '02 noyabr 2026', time: '08:30', amount: 10, rrn: '3309876012', card: 'Yelobank **5312', ...azercell },
]

export type BankCard = { id: string; bank: string; last4: string; color: string }

export const bankCards: BankCard[] = [
  { id: 'leo', bank: 'Leobank', last4: '7789', color: '#1c1c1c' },
  { id: 'bir', bank: 'Birbank', last4: '4938', color: '#ee3333' },
  { id: 'yelo', bank: 'Yelobank', last4: '5312', color: '#f2cc1a' },
]

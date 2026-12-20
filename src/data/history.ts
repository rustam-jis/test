import iconBriefcase from '../assets/cabinet/icons/briefcase-24.svg'
import iconCar from '../assets/cabinet/icons/car-front-24.svg'
import iconFile from '../assets/cabinet/icons/file-text-24.svg'
import iconHouse from '../assets/cabinet/icons/house-24.svg'
import iconBulb from '../assets/cabinet/icons/lightbulb-24.svg'
import iconLock from '../assets/cabinet/icons/lock-open-24.svg'
import iconPill from '../assets/cabinet/icons/pill-bottle-24.svg'
import iconPhone from '../assets/cabinet/icons/smartphone-24.svg'
import iconFamily from '../assets/cabinet/icons/users-round-24.svg'
import type { LozengeType } from '../components/Lozenge/Lozenge'
import { cabinetBase } from '../lib/cabinetPath'

/* Kabinet · Tarixçəm — every kind of action the citizen took, as one timeline. */

export const historyHref = `${cabinetBase}/tarixce`

export type HistoryCategory = 'senedler' | 'neqliyyat' | 'emlak' | 'kommunal' | 'mobil' | 'mesgulluq' | 'saglamliq' | 'icazeler' | 'aile'

/** Each category has the kit accent colour of its outline icon (accent/* on accent/*-tint). */
export const historyCategories: Record<HistoryCategory, { label: string; icon: string; color: string; tint: string }> = {
  senedler: { label: 'Sənədlər', icon: iconFile, color: 'var(--color-accent-blue)', tint: 'var(--palette-sirab-alpha)' },
  neqliyyat: { label: 'Nəqliyyat', icon: iconCar, color: 'var(--color-accent-teal)', tint: 'var(--palette-sapphire-alpha)' },
  emlak: { label: 'Əmlak', icon: iconHouse, color: 'var(--color-accent-orange)', tint: 'var(--palette-orange-alpha)' },
  kommunal: { label: 'Kommunal', icon: iconBulb, color: 'var(--color-accent-green)', tint: 'var(--palette-green-alpha)' },
  mobil: { label: 'Mobil', icon: iconPhone, color: 'var(--color-accent-cyan)', tint: 'var(--palette-dodger-alpha)' },
  mesgulluq: { label: 'Məşğulluq', icon: iconBriefcase, color: 'var(--color-accent-magenta)', tint: 'var(--palette-rubby-red-alpha)' },
  saglamliq: { label: 'Sağlamlıq', icon: iconPill, color: 'var(--color-accent-red)', tint: 'var(--palette-red-alpha)' },
  icazeler: { label: 'İcazələr', icon: iconLock, color: 'var(--color-accent-purple)', tint: 'var(--palette-purple-alpha)' },
  aile: { label: 'Ailə', icon: iconFamily, color: 'var(--color-accent-cyan)', tint: 'var(--palette-dodger-alpha)' },
}

export type PaymentKind = 'kommunal' | 'cerime' | 'rusum' | 'mobil'

export const paymentKinds: Record<PaymentKind, string> = {
  kommunal: 'Kommunal',
  cerime: 'Cərimələr',
  rusum: 'Rüsum və vergilər',
  mobil: 'Mobil',
}

/** "Növ" — the first filter: every action is a document, a payment or a data permission. */
export type HistoryType = 'senedler' | 'odenisler' | 'icazeler'

export const historyTypes: Record<HistoryType, string> = {
  senedler: 'Sənədlər',
  odenisler: 'Ödənişlər',
  icazeler: 'İcazələr',
}

export const historyTypeOf = (event: HistoryEvent): HistoryType =>
  event.payment ? 'odenisler' : event.category === 'icazeler' ? 'icazeler' : 'senedler'

/** A stage of an order; without `date` it has not happened yet, `current` marks the one in progress. */
export type HistoryStep = { label: string; date?: string; current?: boolean }

export type HistoryEvent = {
  id: string
  /** ISO date, newest first in the list. */
  date: string
  time: string
  category: HistoryCategory
  title: string
  /** Agency, number or person the action was about. */
  meta: string
  status?: { label: string; type: LozengeType }
  payment?: { kind: PaymentKind; amount: number }
  /** An order you can follow: every stage with its date. */
  steps?: HistoryStep[]
  href?: string
}

export const historyEvents: HistoryEvent[] = [
  {
    id: 'h-mehkumluq',
    date: '2026-12-16',
    time: '10:12',
    category: 'senedler',
    title: 'Məhkumluq haqqında arayış sifariş edildi',
    meta: 'Daxili İşlər Nazirliyi · № AR-2026-118230',
    status: { label: 'Hazırlanır', type: 'warning' },
    steps: [
      { label: 'Sifariş verildi', date: '16 dek, 10:12' },
      { label: 'Ödəniş edildi', date: '16 dek, 10:14' },
      { label: 'Hazırlanır', date: '16 dek, 10:20', current: true },
      { label: 'Hazırdır' },
      { label: 'Təhvil alındı' },
    ],
  },
  { id: 'h-isiq', date: '2026-12-12', time: '21:00', category: 'kommunal', title: 'Azərişıq ödənişi', meta: 'Abonent 9876543210 · Leobank **7789', payment: { kind: 'kommunal', amount: 18.3 } },
  { id: 'h-ayna', date: '2026-12-12', time: '15:40', category: 'neqliyyat', title: 'AYNA cəriməsi ödənildi', meta: '10-AB-123 · Protokol AZ-2026-0451', payment: { kind: 'cerime', amount: 18 } },
  {
    id: 'h-birbank',
    date: '2026-12-05',
    time: '11:30',
    category: 'icazeler',
    title: 'Birbank-a sorğu icazəsi verildi',
    meta: 'Şəxsiyyət və gəlir məlumatları · 6 ay',
    status: { label: 'Aktiv', type: 'positive' },
  },
  { id: 'h-qaz', date: '2026-11-02', time: '10:20', category: 'kommunal', title: 'Azəriqaz ödənişi', meta: 'Abonent 1234567890 · Birbank **4938', payment: { kind: 'kommunal', amount: 24.6 } },
  { id: 'h-su', date: '2026-11-02', time: '09:05', category: 'kommunal', title: 'Azərsu ödənişi', meta: 'Abonent 5550123400 · Birbank **4938', payment: { kind: 'kommunal', amount: 6.1 } },
  { id: 'h-azercell', date: '2026-11-02', time: '08:30', category: 'mobil', title: 'Azərcell balansı artırıldı', meta: '+994 50 123 45 67 · Yelobank **5312', payment: { kind: 'mobil', amount: 10 } },
  {
    id: 'h-etibarname',
    date: '2026-10-18',
    time: '14:05',
    category: 'neqliyyat',
    title: 'Avtomobil üçün etibarnamə verildi',
    meta: 'Mercedes-Benz E-Class · 77-UD-365 · Rəşad Əliyev',
    status: { label: '18.10.2027-dək', type: 'neutral-gray' },
    steps: [
      { label: 'Müraciət edildi', date: '18 okt, 13:40' },
      { label: 'Notarius təsdiqlədi', date: '18 okt, 14:02' },
      { label: 'Qüvvəyə mindi', date: '18 okt, 14:05' },
    ],
  },
  {
    id: 'h-yasayis',
    date: '2026-09-20',
    time: '16:45',
    category: 'senedler',
    title: 'Yaşayış yeri üzrə arayış alındı',
    meta: 'Daxili İşlər Nazirliyi · № AR-2026-097410',
    status: { label: 'Təhvil alındı', type: 'positive' },
    steps: [
      { label: 'Sifariş verildi', date: '17 sen, 09:30' },
      { label: 'Ödəniş edildi', date: '17 sen, 09:31' },
      { label: 'Hazırlanır', date: '17 sen, 09:40' },
      { label: 'Hazırdır', date: '19 sen, 12:00' },
      { label: 'Təhvil alındı', date: '20 sen, 16:45' },
    ],
  },
  {
    id: 'h-bagca',
    date: '2026-05-14',
    time: '12:10',
    category: 'aile',
    title: 'Uşaq bağçaya qeydiyyata alındı',
    meta: 'Aylin Məmmədova · 112 saylı körpələr evi-uşaq bağçası',
    status: { label: 'Təsdiqlənib', type: 'positive' },
  },
  { id: 'h-hekim', date: '2026-03-03', time: '09:00', category: 'saglamliq', title: 'Ailə həkiminə qəbul', meta: '3 saylı şəhər poliklinikası · Dr. Leyla Hüseynova', status: { label: 'Baş tutub', type: 'neutral-gray' } },
  { id: 'h-emlak-vergi', date: '2025-11-10', time: '18:20', category: 'emlak', title: 'Əmlak vergisi ödənildi', meta: 'Bakı, Nəsimi r., Ş. Bədəlbəyli küç. 12 · 2025-ci il', payment: { kind: 'rusum', amount: 42 } },
  {
    id: 'h-sv',
    date: '2025-10-22',
    time: '11:00',
    category: 'senedler',
    title: 'Şəxsiyyət vəsiqəsi yeniləndi',
    meta: 'ASAN xidmət · Bakı 1 saylı mərkəz',
    status: { label: 'Təhvil alındı', type: 'positive' },
    steps: [
      { label: 'Müraciət edildi', date: '08 okt, 10:15' },
      { label: 'Biometrik məlumat alındı', date: '08 okt, 10:40' },
      { label: 'Hazırlanır', date: '09 okt, 09:00' },
      { label: 'Hazırdır', date: '20 okt, 15:30' },
      { label: 'Təhvil alındı', date: '22 okt, 11:00' },
    ],
  },
  { id: 'h-cixaris', date: '2025-08-01', time: '15:15', category: 'emlak', title: 'Daşınmaz əmlak üzrə çıxarış alındı', meta: 'Əmlak Məsələləri Dövlət Xidməti · Reyestr № 0110-2241', status: { label: 'Elektron', type: 'neutral-gray' } },
  {
    id: 'h-rabitebank',
    date: '2025-06-12',
    time: '13:20',
    category: 'icazeler',
    title: 'Rabitəbank-a sorğu icazəsi verildi',
    meta: 'Gəlir və əmlak məlumatları · 12 ay',
    status: { label: 'Müddəti bitib', type: 'neutral-gray' },
  },
  {
    id: 'h-azparking',
    date: '2025-03-20',
    time: '09:45',
    category: 'icazeler',
    title: 'Azparking-ə sorğu icazəsi verildi',
    meta: 'Avtomobil məlumatları · 6 ay',
    status: { label: 'Müddəti bitib', type: 'neutral-gray' },
  },
  { id: 'h-surucu-rusum', date: '2025-02-15', time: '10:05', category: 'neqliyyat', title: 'Sürücülük vəsiqəsi üçün dövlət rüsumu', meta: 'Daxili İşlər Nazirliyi · B kateqoriyası', payment: { kind: 'rusum', amount: 30 } },
  {
    id: 'h-muqavile',
    date: '2024-09-09',
    time: '17:30',
    category: 'mesgulluq',
    title: 'Əmək müqaviləsi bağlandı',
    meta: 'Kapital Bank ASC · Baş mütəxəssis',
    status: { label: 'Qüvvədədir', type: 'positive' },
  },
]

export const historyYears = [...new Set(historyEvents.map((event) => event.date.slice(0, 4)))]

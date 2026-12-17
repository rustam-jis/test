import type { CSSProperties } from 'react'
import type { LogoLayer } from '../components/Avatar/Avatar'
import type { LozengeType } from '../components/Lozenge/Lozenge'
import type { SearchChip } from '../components/SearchAi/SearchAi'
import { cabinetBase } from '../lib/cabinetPath'
import { categories, type IllustrationLayer } from './home'
import { govLogos } from './homeV2'

import iconBriefcase from '../assets/cabinet/icons/briefcase-business-24.svg'
import iconCarFront from '../assets/cabinet/icons/car-front-24.svg'
import iconFileCheck from '../assets/cabinet/icons/file-check-24.svg'
import iconGrip from '../assets/cabinet/icons/grip-24.svg'
import iconLockOpen from '../assets/cabinet/icons/lock-open-24.svg'
import iconHome from '../assets/cabinet/icons/home.svg'
import iconGrid from '../assets/cabinet/icons/layout-grid.svg'
import iconFile from '../assets/cabinet/icons/file.svg'
import iconWallet from '../assets/cabinet/icons/wallet.svg'
import iconBell from '../assets/cabinet/icons/bell.svg'
import iconHistory from '../assets/icons/history.svg'
import iconBookLock from '../assets/cabinet/icons/book-lock.svg'
import iconFiles from '../assets/cabinet/icons/files.svg'
import iconMail from '../assets/cabinet/icons/mail.svg'
import iconShieldEllipsis from '../assets/cabinet/icons/shield-ellipsis.svg'
import iconSettings from '../assets/cabinet/icons/settings.svg'
import iconHeadphones from '../assets/cabinet/icons/headphones.svg'
import userPhoto from '../assets/cabinet/user-photo.png'
import promo1 from '../assets/cabinet/promo/promo-1.png'
import promo2 from '../assets/cabinet/promo/promo-2.png'
import promo3 from '../assets/cabinet/promo/promo-3.png'
import promo4 from '../assets/cabinet/promo/promo-4.png'
import logoAyna from '../assets/logos/gov/ayna.png'
import dialogWarning from '../assets/cabinet/illustrations/dialog-warning.png'
import dialogSign from '../assets/cabinet/illustrations/dialog-sign.png'
import lifebuoy from '../assets/cabinet/illustrations/lifebuoy.png'

/*
 * Şəxsi kabinet · Ana səhifə (Figma "Kabinet / Ana səhifə — Desktop", 280:62).
 * Demo data for a signed-in citizen; replace with the cabinet API when it is available.
 */

/* ── İstifadəçi ───────────────────────────────────────── */

export const cabinetUser = {
  firstName: 'Namiq',
  fullName: 'Namiq Məmmədov',
  fin: '5ABC1D2',
  photo: userPhoto,
  /** avatar type=image transform: full width, 134.62% tall, nudged up 7.35%. */
  photoCrop: { left: 0, top: '-7.35%', width: '100%', height: '134.62%' } satisfies CSSProperties,
  unreadNotifications: 3,
}

/* ── Axtarış paneli ───────────────────────────────────── */

/** Categories open on the Xidmətlər page (`#<category id>`), İcazələr is a block of Ana səhifə, the certificate is a search. */
export const cabinetSearchChips: SearchChip[] = [
  { label: 'Nəqliyyat', icon: iconCarFront, color: 'var(--color-accent-teal)', href: `${cabinetBase}/xidmetler#neqliyyat` },
  { label: 'İcazələr', icon: iconLockOpen, color: 'var(--color-accent-orange)', href: `${cabinetBase}#kabinet-icazeler` },
  { label: 'Məhkumluq arayışı', icon: iconFileCheck, color: 'var(--color-accent-purple)' },
  { label: 'Məşğulluq', icon: iconBriefcase, color: 'var(--color-accent-magenta)', href: `${cabinetBase}/xidmetler/mesgulluq` },
  { label: 'Bütün xidmətlər', icon: iconGrip, color: 'var(--color-icon-brand)', href: `${cabinetBase}/xidmetler`, brand: true },
]

/* ── Sidebar (kabinet / sidebar) ──────────────────────── */

export type CabinetNavItem = {
  id: string
  label: string
  icon: string
  href: string
  /** Red number at the end of the row. */
  count?: number
  /** Tag at the end of the row, e.g. "Yeni" for a new section. */
  tag?: string
}

export type CabinetNavGroup = { id: string; title?: string; items: CabinetNavItem[] }

export const cabinetNavGroups: CabinetNavGroup[] = [
  {
    id: 'esas',
    title: 'Əsas',
    items: [
      { id: 'esas', label: 'Əsas', icon: iconHome, href: cabinetBase },
      { id: 'xidmetler', label: 'Məlumatlar və xidmətlər', icon: iconGrid, href: `${cabinetBase}/xidmetler` },
      { id: 'senedlerim', label: 'Sənədlərim', icon: iconFile, href: `${cabinetBase}/senedler` },
      { id: 'odenisler', label: 'Ödənişlər', icon: iconWallet, href: `${cabinetBase}/odenisler` },
      { id: 'bildirisler', label: 'Bildirişlər', icon: iconBell, href: `${cabinetBase}/bildirisler`, count: 3 },
      { id: 'tarixcem', label: 'Tarixçəm', icon: iconHistory, href: `${cabinetBase}/tarixce`, tag: 'Yeni' },
    ],
  },
  {
    // The mobile app's "Daha çox" tab, every item listed (Hesab tənzimləmələri is the user row at the bottom)
    id: 'daha-cox',
    title: 'Daha çox',
    items: [
      { id: 'sorgulama-icazeleri', label: 'Sorğulama icazələri', icon: iconBookLock, href: '#' },
      { id: 'paylasdigim-melumatlar', label: 'Paylaşdığım məlumatlar', icon: iconFiles, href: '#' },
      { id: 'mektub', label: 'Dövlət qurumlarına məktub', icon: iconMail, href: '#' },
      { id: 'destek', label: 'Dəstək mərkəzi', icon: iconHeadphones, href: '#' },
      { id: 'tenzimlemeler', label: 'Tənzimləmələr', icon: iconSettings, href: '#' },
    ],
  },
  {
    // Last in the menu; on a short window it is reached by scrolling the menu
    id: 'huquqi',
    items: [{ id: 'mexfilik', label: 'Məxfilik siyasəti', icon: iconShieldEllipsis, href: '#' }],
  },
]

/* ── Yeniliklər (card / promo) ────────────────────────── */

export type PromoCard = {
  id: string
  color: 'purple' | 'white' | 'dark' | 'blue'
  /** Each entry is one paragraph, as in the Figma text layer. */
  lines: string[]
  image: string
  /** Image transform inside the 112px 'şəkil' box (cover when omitted). */
  imageCrop?: CSSProperties
  href: string
}

export const promoCards: PromoCard[] = [
  {
    id: 'promo-1',
    color: 'purple',
    lines: ['MyGov platforması', '2 yaşında 4 milyon istifadəçiyə çatıb'],
    image: promo1,
    imageCrop: { left: '-41.67%', top: 0, width: '190.69%', height: '100%' },
    href: '#',
  },
  {
    id: 'promo-2',
    color: 'white',
    lines: ['“mygov” platforması', '2 yaşında 4 milyon istifadəçiyə çatıb'],
    image: promo2,
    href: '#',
  },
  {
    id: 'promo-3',
    color: 'dark',
    lines: ['MyGov platforması', '2 yaşında 4 milyon istifadəçiyə çatıb'],
    image: promo3,
    imageCrop: { left: '-18.63%', top: '-35.29%', width: '137.25%', height: '171.57%' },
    href: '#',
  },
  {
    id: 'promo-4',
    color: 'blue',
    lines: ['Daha bir neçə notariat xidməti “mygov”a inteqrasiya edilib'],
    image: promo4,
    href: '#',
  },
]

/* ── Sənədlər (Home V-6 sign-in banner) ───────────────── */

const layersOf = (name: string): IllustrationLayer[] => categories.find((c) => c.name === name)?.layers ?? []
/** `.illustration / categories` plate colour of a Home category. */
const tintOf = (name: string): string | undefined => categories.find((c) => c.name === name)?.tint

export const documentsSummary = { label: 'Sənədlər', value: 6, layers: layersOf('Notariat'), badge: '2 yeni' }

/* ── Son müraciətlər ──────────────────────────────────── */

export type Application = { id: string; title: string; meta: string; status: string; statusType: LozengeType; href: string }

export const recentApplications: Application[] = [
  {
    id: '2026-114523',
    title: 'Məhkumluq haqqında arayış',
    meta: 'DİN · № 2026-114523 · 08.12.2026',
    status: 'İcrada',
    statusType: 'warning',
    href: '#',
  },
  {
    id: '2026-113870',
    title: 'Yaşayış yeri üzrə arayış',
    meta: 'DİN · № 2026-113870 · 05.12.2026',
    status: 'Hazırdır',
    statusType: 'positive',
    href: '#',
  },
  {
    id: '2026-112455',
    title: 'Doğum haqqında şəhadətnamə (dublikat)',
    meta: 'Ədliyyə Nazirliyi · № 2026-112455 · 28.11.2026',
    status: 'Tamamlanıb',
    statusType: 'neutral-gray',
    href: '#',
  },
]

/* ── Ödəniş borcları ──────────────────────────────────── */

export type Debt = { id: string; title: string; meta: string; amount: number; logo: LogoLayer; href: string }

/** The desktop frame puts the AYNA emblem on "DYP cəriməsi" (the mobile frame uses DİN). */
export const aynaEmblem: LogoLayer = { src: logoAyna, img: { left: '17.68%', top: '13.6%', width: '174.06%', height: '72.8%' } }

export const paymentDebts: Debt[] = [
  { id: 'azeriqaz', title: 'Azəriqaz', meta: 'Abonent: 1234567890', amount: 34, logo: govLogos.azeriqaz, href: '#' },
  { id: 'dyp', title: 'DYP cəriməsi', meta: '10-AB-123 · 05.12.2026', amount: 80, logo: aynaEmblem, href: '#' },
]

/** 34.00 ₼ / 15 390.32 ₼ — the design uses a point and two decimals; thousands are split by a no-break space. */
export const formatManat = (amount: number) => `${amount.toFixed(2).replace(/\B(?=(\d{3})+\.)/g, '\u00a0')} ₼`

/* ── Bildirişlər (mobile app `.notifications`, Figma 364:53267) ── */

/** `.illustration / dialog` crops inside the avatar (relative to the plate). */
const dialogWarningLayer: IllustrationLayer = { src: dialogWarning, img: { left: '9.5%', top: '8.27%', width: '83.47%', height: '83.47%' } }
const dialogSignLayer: IllustrationLayer = { src: dialogSign, img: { left: '8.04%', top: '8.41%', width: '83.19%', height: '83.19%' } }

export type CabinetNotification = {
  id: string
  text: string
  meta?: string
  illustration: IllustrationLayer
  action?: { label: string; href: string }
}

// Spelling fixed from the app frame: "üzəridir / üzərədir" → "üzrədir", "təstiq" → "təsdiq".
export const notifications: CabinetNotification[] = [
  {
    id: 'cerime',
    text: 'Cərimənizin güzəşt müddəti bitmək üzrədir',
    meta: 'No 12343567',
    illustration: dialogWarningLayer,
    action: { label: 'Ödəniş et', href: '#' },
  },
  {
    id: 'muqavile',
    text: 'Əmək müqaviləniz təsdiq üçün sizi gözləyir',
    meta: 'Kapital Bank ASC',
    illustration: dialogSignLayer,
    action: { label: 'İmzala', href: `${cabinetBase}/senedler/muqavileler/m-114900` },
  },
]

/* ── Sığortalarınız (`.widgets / inshurance`, 386:10457) ── */

export type Insurance = {
  id: string
  title: string
  meta: string
  status: string
  statusType: LozengeType
  layers: IllustrationLayer[]
  tint?: string
  href: string
}

export const insurances: Insurance[] = [
  { id: 'emlak', title: 'Əmlakın icbari sığortası', meta: 'Əmlakın ünvanı', status: 'Aktiv', statusType: 'positive-solid', layers: layersOf('Əmlak'), tint: tintOf('Əmlak'), href: '#' },
  {
    id: 'avtomobil',
    title: 'Avtomobilin icbari sığortası',
    meta: '10-XX-123',
    status: '12 gün qalıb',
    statusType: 'warning-solid',
    layers: layersOf('Nəqliyyat'),
    tint: tintOf('Nəqliyyat'),
    href: '#',
  },
]

export const insuranceOffer = {
  text: 'Həyatınızı sığortalayın və gözlənilməz təhlükələrdən qorunun.',
  action: 'Həyat sığortası alın',
  href: '#',
  image: lifebuoy,
  /** image 10 transform inside its 64px box */
  imageCrop: { left: '-9.11%', top: '-9.62%', width: '119.79%', height: '119.79%' } satisfies CSSProperties,
}

/* ── İcazələr (who may read the citizen's data; Figma 391:6023) ── */

export type Access = {
  id: string
  name: string
  /** Təşkilat (a company) or Sistem (a state information system). */
  kind: 'Təşkilat' | 'Sistem'
  icon: 'building' | 'car'
  detail: string
  /** pending — a new request waiting for the citizen; active — access already granted. */
  status: 'pending' | 'active'
  href: string
}

export const accesses: Access[] = [
  { id: 'birbank', name: 'Birbank', kind: 'Təşkilat', icon: 'building', detail: '2 kateqoriyaya icazə istəyir', status: 'pending', href: '#' },
  { id: 'rabitebank', name: 'Rabitəbank', kind: 'Təşkilat', icon: 'building', detail: '3 kateqoriyaya icazə verilib', status: 'active', href: '#' },
  { id: 'azparking', name: 'Azparking', kind: 'Sistem', icon: 'car', detail: 'Son giriş: 05.10.2026', status: 'active', href: '#' },
]

/* ── Fövqəladə nömrələr (`.widgets / urgent phones`, 364:53292) ── */

// "Təlici" in the app frame is a typo for "Təcili".
export const emergencyNumbers = [
  { number: '112', name: 'Fövqəladə Hallar Nazirliyi' },
  { number: '102', name: 'Polis' },
  { number: '103', name: 'Təcili tibbi yardım' },
  { number: '101', name: 'Yanğın haqqında' },
  { number: '104', name: 'Azəriqaz' },
]

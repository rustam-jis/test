import type { CSSProperties } from 'react'

import notariat from '../assets/categories/notariat.png'
import neqliyyat from '../assets/categories/neqliyyat.png'
import sexsi from '../assets/categories/sexsi.png'
import mesgulluq from '../assets/categories/mesgulluq.png'
import aile from '../assets/categories/aile.png'
import tehsil from '../assets/categories/tehsil.png'
import kommunal1 from '../assets/categories/kommunal-1.png'
import kommunal2 from '../assets/categories/kommunal-2.png'
import emlak from '../assets/categories/emlak.png'
import herbi from '../assets/categories/herbi.png'
import miqrasiya from '../assets/categories/miqrasiya.png'
import saglamliq from '../assets/categories/saglamliq.png'
import sosial from '../assets/categories/sosial.png'
import rabite from '../assets/categories/rabite.png'
import gomruk from '../assets/categories/gomruk.png'

import lifeUsaq32 from '../assets/icons/life/usaq-gozleyirem-32.svg'
import lifeMekteb32 from '../assets/icons/life/mekteb-32.svg'
import lifeAliMekteb32 from '../assets/icons/life/ali-mekteb-32.svg'
import lifeAile32 from '../assets/icons/life/aile-32.svg'
import lifeAvtomobil32 from '../assets/icons/life/avtomobil-32.svg'
import lifeEv32 from '../assets/icons/life/ev-32.svg'
import lifeKiraye32 from '../assets/icons/life/kiraye-32.svg'
import lifeSurucu32 from '../assets/icons/life/surucululuk-32.svg'
import lifeIs32 from '../assets/icons/life/ise-duzelirem-32.svg'
import lifeDunya32 from '../assets/icons/life/dunyaya-geldi-32.svg'
import lifeTeqaud32 from '../assets/icons/life/teqaud-32.svg'
import lifeElillik32 from '../assets/icons/life/elillik-32.svg'
import lifeSosial32 from '../assets/icons/life/sosial-yardim-32.svg'
import lifeHekim32 from '../assets/icons/life/hekim-32.svg'
import lifeSeyahet32 from '../assets/icons/life/seyahet-32.svg'
import lifeKocurem32 from '../assets/icons/life/kocurem-32.svg'
import lifeSexsiyyet32 from '../assets/icons/life/sexsiyyet-32.svg'
import lifeHerbi32 from '../assets/icons/life/herbi-32.svg'
import lifeUsaq24 from '../assets/icons/life/usaq-gozleyirem-24.svg'
import lifeDunya24 from '../assets/icons/life/dunyaya-geldi-24.svg'
import lifeBagca24 from '../assets/icons/life/bagca-24.svg'
import lifeMekteb24 from '../assets/icons/life/mekteb-24.svg'
import lifeAliMekteb24 from '../assets/icons/life/ali-mekteb-24.svg'
import lifeAile24 from '../assets/icons/life/aile-24.svg'
import lifeBosaniram24 from '../assets/icons/life/bosaniram-24.svg'
import lifeEv24 from '../assets/icons/life/ev-24.svg'
import lifeKiraye24 from '../assets/icons/life/kiraye-24.svg'
import lifeAvtomobil24 from '../assets/icons/life/avtomobil-24.svg'
import lifeSurucu24 from '../assets/icons/life/surucululuk-24.svg'
import lifeIs24 from '../assets/icons/life/ise-duzelirem-24.svg'
import lifeIsimiItirdim24 from '../assets/icons/life/isimi-itirdim-24.svg'
import lifeBiznes24 from '../assets/icons/life/biznes-24.svg'
import lifeTeqaud24 from '../assets/icons/life/teqaud-24.svg'
import lifeElillik24 from '../assets/icons/life/elillik-24.svg'

import logoEdliyye from '../assets/logos/gov/edliyye.png'
import logoDin from '../assets/logos/gov/din.png'
import logoEesmn from '../assets/logos/gov/eesmn.png'
import logoMudafie from '../assets/logos/gov/mudafie.png'
import logoSehiyye from '../assets/logos/gov/sehiyye.png'
import logoRinn from '../assets/logos/gov/rinn.png'
import logoIqtisadiyyat from '../assets/logos/gov/iqtisadiyyat.png'
import logoEnergetika from '../assets/logos/gov/energetika.png'
import logoFhn from '../assets/logos/gov/fhn.png'
import logoXin from '../assets/logos/gov/xin.png'
import logoGencler from '../assets/logos/gov/genclar-idman.png'
import logoDsmf from '../assets/logos/gov/dsmf.png'
import logoKendTeserrufati from '../assets/logos/gov/kend-teserrufati.png'
import logoAyna from '../assets/logos/gov/ayna.png'

import news1 from '../assets/images/news-1.png'
import news2 from '../assets/images/news-2.png'
import news3 from '../assets/images/news-3.png'

import facebook from '../assets/icons/facebook.svg'
import linkedin from '../assets/icons/linkedin.svg'
import instagram from '../assets/icons/instagram.svg'
import youtube from '../assets/icons/youtube.svg'
import x from '../assets/icons/x.svg'
import tiktok from '../assets/icons/tiktok.svg'

/* ── Navigation ───────────────────────────────────────── */

export type NavItem = { label: string; href: string; current?: boolean }

export const mainNav: NavItem[] = [
  { label: 'Əsas', href: '#', current: true },
  { label: 'Xidmətlər', href: '#' },
  { label: 'Ödənişlər', href: '#' },
]

export const portals: NavItem[] = [
  { label: 'Vətəndaşlar üçün', href: '#', current: true },
  { label: 'Biznes subyektləri üçün', href: '#' },
]

/* ── Search ───────────────────────────────────────────── */

export const searchChips = ['Nəqliyyat', 'İcazələr', 'Məhkumluq arayışı', 'Məşğulluq']

/* ── Categories (category / item · style=3d) ──────────── */

/** One image layer of `.illustration / categories`, positioned exactly as in Figma. */
export type IllustrationLayer = {
  src: string
  /** CSS `inset` of the clipping box inside the 72px tile (default `0`). */
  box?: string
  /** Position and size of the image inside the clipping box. */
  img: CSSProperties
}

export type Category = {
  name: string
  href: string
  tint: string
  layers: IllustrationLayer[]
}

const fill: CSSProperties = { inset: 0, width: '100%', height: '100%' }
const nudge = '-0.08% 0.08% 0.08% -0.08%'

export const categories: Category[] = [
  {
    name: 'Notariat',
    href: '#',
    tint: 'var(--palette-sirab-alpha)',
    layers: [{ src: notariat, box: nudge, img: fill }],
  },
  {
    name: 'Nəqliyyat',
    href: '#',
    tint: 'var(--palette-orange-alpha)',
    layers: [
      {
        src: neqliyyat,
        box: '1.17% 0 1.17% 0.39%',
        img: { left: '-0.18%', top: '-6.31%', width: '100.36%', height: '100%' },
      },
    ],
  },
  {
    name: 'Şəxsi',
    href: '#',
    tint: 'var(--palette-dodger-alpha)',
    layers: [{ src: sexsi, img: { left: '9.94%', top: '10.12%', width: '79.82%', height: '79.82%' } }],
  },
  {
    name: 'Məşğulluq',
    href: '#',
    tint: 'var(--palette-sirab-alpha)',
    layers: [
      { src: mesgulluq, box: nudge, img: { left: '10.47%', top: '10.47%', width: '79.06%', height: '79.06%' } },
    ],
  },
  {
    name: 'Ailə',
    href: '#',
    tint: 'var(--palette-sapphire-alpha)',
    layers: [{ src: aile, img: { left: '9.19%', top: '9.19%', width: '81.8%', height: '81.8%' } }],
  },
  {
    name: 'Təhsil',
    href: '#',
    tint: 'var(--palette-purple-alpha)',
    layers: [{ src: tehsil, img: { left: '6.46%', top: '11.71%', width: '87.46%', height: '86.99%' } }],
  },
  /* Kit `.illustration / categories` category/state=rabitə (Web UI Kit 3770:23414) — 7th of row 1 */
  {
    name: 'Rabitə',
    href: '#',
    tint: 'var(--palette-purple-alpha)',
    layers: [{ src: rabite, img: { left: '6.04%', top: '6.16%', width: '87.87%', height: '87.87%' } }],
  },
  {
    name: 'Kommunal',
    href: '#',
    tint: 'var(--palette-green-alpha)',
    layers: [
      { src: kommunal1, box: '11.33% 32.77% 30.19% 11.33%', img: { ...fill, objectFit: 'cover' } },
      {
        src: kommunal2,
        box: '24.53% 11.33% 11.33% 27.36%',
        img: { left: '-21.66%', top: '-22.08%', width: '144.16%', height: '144.16%' },
      },
    ],
  },
  {
    name: 'Əmlak',
    href: '#',
    tint: 'var(--palette-purple-alpha)',
    layers: [{ src: emlak, img: { left: '16.28%', top: '15.47%', width: '67.31%', height: '69.06%' } }],
  },
  {
    name: 'Hərbi',
    href: '#',
    tint: 'var(--palette-sapphire-alpha)',
    layers: [{ src: herbi, img: { left: '9.86%', top: '10.33%', width: '79.99%', height: '79.64%' } }],
  },
  {
    name: 'Miqrasiya',
    href: '#',
    tint: 'var(--palette-sirab-alpha)',
    layers: [{ src: miqrasiya, img: { left: '13.42%', top: '13.22%', width: '73.51%', height: '73.51%' } }],
  },
  {
    name: 'Sağlamlıq',
    href: '#',
    tint: 'var(--palette-rubby-red-alpha)',
    layers: [
      {
        src: saglamliq,
        box: '0.06% -0.06% -0.06% 0.06%',
        img: { left: '11.98%', top: '12.17%', width: '75.85%', height: '75.85%' },
      },
    ],
  },
  {
    name: 'Sosial müdafiə və təminat',
    href: '#',
    tint: 'var(--palette-orange-alpha)',
    layers: [{ src: sosial, box: nudge, img: { left: '4.8%', top: '4.83%', width: '90.64%', height: '90.64%' } }],
  },
  /* category/state=gömrük (Web UI Kit 4919:14) — 7th of row 2 */
  {
    name: 'Gömrük',
    href: '#',
    tint: 'var(--palette-green-alpha)',
    layers: [
      {
        src: gomruk,
        box: '1.17% 0 1.17% 0.39%',
        img: { left: '-1.46%', top: '-0.01%', width: '103.54%', height: '95.95%' },
      },
    ],
  },
]

export type HomeTab = 'kateqoriyalar' | 'heyat-hadiseleri' | 'qurumlar'

export const homeTabs: Array<{ id: HomeTab; label: string }> = [
  { id: 'kateqoriyalar', label: 'Kateqoriyalar' },
  { id: 'heyat-hadiseleri', label: 'Həyat hadisələri' },
  { id: 'qurumlar', label: 'Qurumlar' },
]

/* ── Life events (category / item · style=outline) ────── */

/** Accent family: tile = `accent/<tone>-tint`, icon = `accent/<tone>`. */
export type Tone = 'magenta' | 'purple' | 'red' | 'orange' | 'green' | 'blue' | 'teal' | 'cyan'

/** `accent/<tone>-tint` — the tile behind an outline icon. */
export const toneTints: Record<Tone, string> = {
  magenta: 'var(--palette-rubby-red-alpha)',
  purple: 'var(--palette-purple-alpha)',
  red: 'var(--palette-red-alpha)',
  orange: 'var(--palette-orange-alpha)',
  green: 'var(--palette-green-alpha)',
  blue: 'var(--palette-sirab-alpha)',
  teal: 'var(--palette-sapphire-alpha)',
  cyan: 'var(--palette-dodger-alpha)',
}

export type LifeEvent = { name: string; href: string; tone: Tone; icon: string }

const event = (name: string, tone: Tone, icon: string): LifeEvent => ({ name, href: '#', tone, icon })

/** Desktop variant (32px icons) — kit `block / category compact` type=həyat hadisələri, layout=desktop. The block shows the first 14 (7 × 2). */
export const lifeEventsDesktop: LifeEvent[] = [
  event('Uşaq gözləyirəm', 'magenta', lifeUsaq32),
  event('Uşağım məktəbə gedir', 'purple', lifeMekteb32),
  event('Ali məktəbə qəbul oldum', 'purple', lifeAliMekteb32),
  event('Ailə qururam', 'red', lifeAile32),
  event('Avtomobil alıram', 'orange', lifeAvtomobil32),
  event('Ev alıram', 'green', lifeEv32),
  event('Kirayə ev tuturam', 'green', lifeKiraye32),
  event('Sürücülük vəsiqəsi alıram', 'orange', lifeSurucu32),
  event('İşə düzəlirəm', 'blue', lifeIs32),
  event('Uşağım dünyaya gəldi', 'magenta', lifeDunya32),
  event('Təqaüdə çıxıram', 'teal', lifeTeqaud32),
  event('Əlillik statusu alıram', 'teal', lifeElillik32),
  event('Sosial yardım alıram', 'teal', lifeSosial32),
  event('Həkimə müraciət edirəm', 'red', lifeHekim32),
  event('Xaricə səyahət edirəm', 'cyan', lifeSeyahet32),
  event('Azərbaycana köçürəm', 'cyan', lifeKocurem32),
  event('Şəxsiyyət vəsiqəsi alıram', 'blue', lifeSexsiyyet32),
  event('Hərbi xidmətə gedirəm', 'green', lifeHerbi32),
]

/** Mobile variant (8 × 2, horizontal scroll, 24px icons) — layout=mobile has its own list and order. */
export const lifeEventsMobile: LifeEvent[] = [
  event('Uşaq gözləyirəm', 'magenta', lifeUsaq24),
  event('Uşağım dünyaya gəldi', 'magenta', lifeDunya24),
  event('Uşağım bağçaya gedir', 'magenta', lifeBagca24),
  event('Uşağım məktəbə gedir', 'purple', lifeMekteb24),
  event('Ali məktəbə qəbul oldum', 'purple', lifeAliMekteb24),
  event('Ailə qururam', 'red', lifeAile24),
  event('Boşanıram', 'red', lifeBosaniram24),
  event('Ev alıram', 'green', lifeEv24),
  event('Kirayə ev tuturam', 'green', lifeKiraye24),
  // The kit's mobile icon is painted accent/teal on an orange tile; orange matches the tile and the desktop variant.
  event('Avtomobil alıram', 'orange', lifeAvtomobil24),
  event('Sürücülük vəsiqəsi alıram', 'orange', lifeSurucu24),
  event('İşə düzəlirəm', 'blue', lifeIs24),
  event('İşimi itirdim', 'blue', lifeIsimiItirdim24),
  event('Biznesə başlayıram', 'blue', lifeBiznes24),
  event('Təqaüdə çıxıram', 'teal', lifeTeqaud24),
  event('Əlillik statusu alıram', 'teal', lifeElillik24),
]

/* ── Agencies (category / item · style=logo → logo type=government) ── */

export type Agency = { name: string; href: string; logo: IllustrationLayer }

/** Same 14 agencies on desktop (7 × 2, 48px logo) and mobile (36px logo); crops are relative to the logo box. */
export const agencies: Agency[] = [
  { name: 'Ədliyyə Nazirliyi', href: '#', logo: { src: logoEdliyye, img: { left: '12.5%', top: '8.42%', width: '75%', height: '82.36%' } } },
  { name: 'Daxili İşlər Nazirliyi', href: '#', logo: { src: logoDin, img: { left: '27.27%', top: '18.19%', width: '45.94%', height: '62.21%' } } },
  {
    name: 'Əmək və Əhalinin Sosial Müdafiəsi Nazirliyi',
    href: '#',
    logo: { src: logoEesmn, img: { left: '-1.25%', top: '8.14%', width: '331.25%', height: '85%' } },
  },
  { name: 'Müdafiə Nazirliyi', href: '#', logo: { src: logoMudafie, img: { left: '20.47%', top: '15.33%', width: '59.53%', height: '74.34%' } } },
  { name: 'Səhiyyə Nazirliyi', href: '#', logo: { src: logoSehiyye, img: { left: '8.94%', top: '8.64%', width: '83.33%', height: '83.33%' } } },
  {
    name: 'Rəqəmsal İnkişaf və Nəqliyyat Nazirliyi',
    href: '#',
    logo: { src: logoRinn, img: { left: '-15.29%', top: '9.8%', width: '128.94%', height: '130.1%' } },
  },
  /* Kit `.logo / government` brand=Kənd Təsərrüfatı Nazirliyi (7142:12) — 7th of row 1 */
  {
    name: 'Kənd Təsərrüfatı Nazirliyi',
    href: '#',
    logo: { src: logoKendTeserrufati, img: { left: '-24.74%', top: '-22.53%', width: '144.18%', height: '144.18%' } },
  },
  { name: 'İqtisadiyyat Nazirliyi', href: '#', logo: { src: logoIqtisadiyyat, img: { left: '5.4%', top: '5.4%', width: '88.38%', height: '88.38%' } } },
  { name: 'Energetika Nazirliyi', href: '#', logo: { src: logoEnergetika, img: { left: '8.79%', top: '9.3%', width: '82.42%', height: '82.42%' } } },
  { name: 'Fövqəladə Hallar Nazirliyi', href: '#', logo: { src: logoFhn, img: { left: '6.51%', top: '6.51%', width: '89.2%', height: '89.2%' } } },
  { name: 'Xarici İşlər Nazirliyi', href: '#', logo: { src: logoXin, img: { left: '-15.25%', top: '-12.87%', width: '129.14%', height: '129.14%' } } },
  { name: 'Gənclər və İdman Nazirliyi', href: '#', logo: { src: logoGencler, img: { ...fill, objectFit: 'cover' } } },
  { name: 'Dövlət Sosial Müdafiə Fondu', href: '#', logo: { src: logoDsmf, box: '8.98%', img: { ...fill, objectFit: 'cover' } } },
  /* brand=AYNA (3770:23499) — 7th of row 2 */
  {
    name: 'Azərbaycan Yerüstü Nəqliyyat Agentliyi',
    href: '#',
    logo: { src: logoAyna, img: { left: '17.68%', top: '13.6%', width: '174.06%', height: '72.8%' } },
  },
]

/* ── News (card / news · vertical) ────────────────────── */

export type NewsItem = { id: string; date: string; isoDate: string; title: string; image: string; href: string }

const newsBase: Array<Omit<NewsItem, 'id'>> = [
  {
    date: '05.10.2026',
    isoDate: '2026-10-05',
    title: 'Ədliyyə Nazirliyinin daha bir neçə notariat xidməti “mygov”a inteqrasiya edilib.',
    image: news1,
    href: '#',
  },
  {
    date: '05.10.2026',
    isoDate: '2026-10-05',
    title: 'Azyaşlıya pasport verilməsi üçün razılıq ərizəsini artıq “mygov”dan əldə etmək mümkündür.',
    image: news2,
    href: '#',
  },
  {
    date: '05.10.2026',
    isoDate: '2026-10-05',
    title: '2026-cı il məzunlarının elektron təhsil sənədləri “mygov” platformasında əlçatandır.',
    image: news3,
    href: '#',
  },
]

/** One row of three (the second row from the Figma frame was removed on request). */
export const news: NewsItem[] = newsBase.map((item, i) => ({ ...item, id: `news-${i + 1}` }))

/* ── Footer (block / footer) ──────────────────────────── */

export type FooterColumn = { id: 'xidmetler' | 'odenisler' | 'haqqimizda' | 'media' | 'elaqe'; title: string; links: string[] }

export const footerColumns: FooterColumn[] = [
  { id: 'xidmetler', title: 'XİDMƏTLƏR', links: ['Sahələr', 'Qurumlar', 'Həyat hadisələri'] },
  {
    id: 'odenisler',
    title: 'ÖDƏNİŞLƏR',
    links: ['Kommunal', 'Daxili İşlər Nazirliyi', 'Digər', 'Digər', 'Digər', 'Digər'],
  },
  {
    id: 'haqqimizda',
    title: 'HAQQIMIZDA',
    links: ['MyGov', 'Xidmət təminatçıları', 'Təlimatlar', 'Normativ hüquqi sənədlər', 'Rəqəmsal İnkişaf Menecerləri (RİM)'],
  },
  { id: 'media', title: 'MEDİA', links: ['Xəbərlər'] },
  {
    id: 'elaqe',
    title: 'ƏLAQƏ',
    links: ['Bizimlə əlaqə', 'Tez-tez verilən suallar', 'Məxfilik siyasəti', 'Sayt xəritəsi'],
  },
]

export const socialLinks = [
  { name: 'Facebook', icon: facebook, href: '#' },
  { name: 'LinkedIn', icon: linkedin, href: '#' },
  { name: 'Instagram', icon: instagram, href: '#' },
  { name: 'YouTube', icon: youtube, href: '#' },
  { name: 'X', icon: x, href: '#' },
  { name: 'TikTok', icon: tiktok, href: '#' },
]

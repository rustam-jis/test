import type { ReactNode } from 'react'
import arrowUpRight from '../../../assets/icons/arrow-up-right.svg'
import photoTeqaud from '../../../assets/v2/photo-teqaud.png'
import photoOvlad from '../../../assets/v2/photo-ovlad.png'
import photoAvtomobil from '../../../assets/v2/photo-avtomobil.png'
import photoAile from '../../../assets/v2/photo-aile.png'
import chart from '../../../assets/v2/chart.svg'
import sparkles from '../../../assets/v2/sparkles-12.svg'
import plus from '../../../assets/v2/plus.svg'
import stars from '../../../assets/v2/stars-14.svg'
import { Avatar } from '../../../components/Avatar/Avatar'
import { CatalogVisual } from '../../../components/CatalogVisual/CatalogVisual'
import type { Visual } from '../../../components/CategoryItem/CategoryItem'
import { MaskIcon } from '../../../components/MaskIcon/MaskIcon'
import { catalogAgencies, catalogCategories } from '../../../data/catalog'
import { toneTints } from '../../../data/home'
import { lifeEvent3d } from '../../../data/lifeEvents3d'
import { pensionBars, utilityBills } from '../../../data/homeV2'
import { cx } from '../../../lib/cx'
import s from './CardArc.module.css'

/** Photo card: picture, bottom shade and a white chip (kit `chips` white/small) or a status box. */
function PhotoCard({ src, children }: { src: string; children: ReactNode }) {
  return (
    <>
      <img src={src} alt="" className={s.photo} />
      <span className={s.shade} />
      {children}
    </>
  )
}

const Chip = ({ children }: { children: ReactNode }) => <span className={s.chip}>{children}</span>

type Tone = 'white' | 'dark' | 'brand'

export type ArcCard = {
  angle: number
  tone?: Tone
  label: string
  content: ReactNode
  /** Where the card leads (V-6). */
  href?: string
}

/** The cards as drawn in Figma: a picture of the platform, with charts and figures (V-2). */
export const pictureCards: ArcCard[] = [
  {
    angle: -52.5,
    label: 'Təqaüdə çıxıram',
    content: (
      <PhotoCard src={photoTeqaud}>
        <Chip>Təqaüdə çıxıram</Chip>
      </PhotoCard>
    ),
  },
  {
    angle: -42,
    tone: 'white',
    label: 'Pensiya kalkulyatoru',
    content: (
      <div className={cx(s.stack, s.gap8)}>
        <p className={s.caption}>Pensiya kalkulyatoru</p>
        <p className={s.value}>
          <span className={s.heading}>486 ₼</span>
          <span className={s.captionMuted}>aylıq</span>
        </p>
        <span className={s.bars}>
          {pensionBars.map((height, i) => (
            <span key={i} className={cx(s.bar, i === pensionBars.length - 1 && s.barActive)} style={{ height }} />
          ))}
        </span>
      </div>
    ),
  },
  {
    angle: -31.5,
    tone: 'white',
    label: 'Kommunal ödənişlər',
    content: (
      <div className={cx(s.stack, s.gap10)}>
        <p className={s.captionBold}>Kommunal ödənişlər</p>
        {utilityBills.map((bill) => (
          <p key={bill.name} className={s.billRow}>
            <Avatar size={24} logo={bill.logo} />
            <span className={s.billName}>{bill.name}</span>
            <span className={s.captionBold}>{bill.amount}</span>
          </p>
        ))}
        <span className={s.divider} />
        <p className={s.total}>
          <span className={s.captionMuted}>Cəmi</span>
          <span className={cx(s.captionBold, s.brandText)}>49,00 ₼</span>
        </p>
      </div>
    ),
  },
  {
    angle: -21,
    label: 'Övladım dünyaya gəldi',
    content: (
      <PhotoCard src={photoOvlad}>
        <span className={s.status}>
          <span className={s.captionBold}>Doğum şəhadətnaməsi</span>
          <span className={cx(s.lozenge, s.lozengePositive)}>Hazırdır</span>
        </span>
      </PhotoCard>
    ),
  },
  {
    angle: -10.5,
    tone: 'white',
    label: 'Onlayn müraciətlər',
    content: (
      <div className={cx(s.stack, s.gap8)}>
        <p className={s.captionBold}>Onlayn müraciətlər</p>
        <p className={cx(s.caption, s.brandText)}>+38% bu il</p>
        <img src={chart} width={144} height={88} alt="" className={s.chart} />
        <p className={s.months}>
          <span>Yan</span>
          <span>Apr</span>
          <span>İyl</span>
          <span>Okt</span>
        </p>
      </div>
    ),
  },
  {
    angle: 0,
    tone: 'dark',
    label: 'mygov AI',
    content: (
      <span className={cx(s.stack, s.between)}>
        <span className={cx(s.stack, s.gap6)}>
          <span className={s.aiTitle}>
            mygov AI
            <span className={s.aiIcon}>
              <img src={sparkles} width={12} height={12} alt="" />
            </span>
          </span>
          <span className={s.body}>Sualınızı yazın — lazım olan xidməti, sənədi və ödənişi biz tapaq.</span>
        </span>
        <span className={s.miniSearch}>Süni intellekt</span>
      </span>
    ),
  },
  {
    angle: 10.5,
    tone: 'brand',
    label: 'Müraciət et',
    content: (
      <div className={cx(s.stack, s.center)}>
        <span className={s.plus}>
          <img src={plus} width={20} height={20} alt="" />
        </span>
        <p className={s.applyTitle}>Müraciət et</p>
        <p className={s.applyText}>840+ xidmət, bir pəncərə</p>
      </div>
    ),
  },
  {
    angle: 21,
    tone: 'white',
    label: 'Sənədlərim',
    content: (
      <div className={cx(s.stack, s.gap6)}>
        <span className={s.lozenges}>
          <span className={cx(s.lozenge, s.lozengeNeutral)}>Vəsiqə</span>
          <span className={cx(s.lozenge, s.lozengeNeutral)}>Pasport</span>
        </span>
        <span className={s.spacer} />
        <p className={s.captionMuted}>Rəqəmsal sənədlər</p>
        <p className={s.big}>12</p>
        <p className={s.caption}>aktiv sənədiniz</p>
      </div>
    ),
  },
  {
    angle: 31.5,
    label: 'Avtomobil aldım',
    content: (
      <PhotoCard src={photoAvtomobil}>
        <Chip>Avtomobil aldım</Chip>
      </PhotoCard>
    ),
  },
  {
    angle: 42,
    tone: 'white',
    label: 'Vətəndaş məmnuniyyəti',
    content: (
      <div className={cx(s.stack, s.gap6)}>
        <p className={s.caption}>Vətəndaş məmnuniyyəti</p>
        <p className={s.big}>98%</p>
        <span className={s.progress}>
          <span className={s.progressFill} />
        </span>
        <span className={s.spacer} />
        <img src={stars} width={78} height={14} alt="" />
      </div>
    ),
  },
  {
    angle: 52.5,
    label: 'Ailə qururam',
    content: (
      <PhotoCard src={photoAile}>
        <Chip>Ailə qururam</Chip>
      </PhotoCard>
    ),
  },
]

/** The place on the arc comes from the order in `linkCards`. */
type LinkCard = Omit<ArcCard, 'angle'>

/** Category, agency or service: art in a circle, then what it is, its name and a short note. */
type EntryProps = { type: string; name: string; note: string; visual: Visual; tone: Tone }

function EntryCard({ type, name, note, visual, tone }: EntryProps) {
  return (
    <span className={cx(s.stack, s.gap2)}>
      <CatalogVisual visual={visual} bare={tone !== 'white'} className={s.entryArt} />
      <span className={s.go}>
        <MaskIcon src={arrowUpRight} size={16} />
      </span>
      <span className={s.spacer} />
      <span className={s.captionMuted}>{type}</span>
      <span className={s.entryName}>{name}</span>
      <span className={s.caption}>{note}</span>
    </span>
  )
}

function category(tone: Tone, name: string, href = '#kateqoriyalar'): LinkCard {
  const entry = catalogCategories.find((item) => item.name === name)!
  const visual: Visual = { kind: 'illustration', tint: entry.tint, layers: entry.layers }
  return {
    tone,
    label: name,
    href,
    content: <EntryCard type="Kateqoriya" name={name} note={`${entry.count} xidmət`} visual={visual} tone={tone} />,
  }
}

function agency(tone: Tone, name: string): LinkCard {
  const entry = catalogAgencies.find((item) => item.name === name)!
  const visual: Visual = { kind: 'logo', logo: entry.logo, bounds: entry.bounds }
  return {
    tone,
    label: name,
    href: '#qurumlar',
    content: <EntryCard type="Dövlət qurumu" name={name} note={`${entry.count} xidmət`} visual={visual} tone={tone} />,
  }
}

/** A single service, with the 3D art of the life event it belongs to. */
function service(tone: Tone, name: string, note: string, art: string): LinkCard {
  const visual: Visual = {
    kind: 'illustration',
    tint: toneTints.blue,
    // 84%: the wide art stays clear of the circle's edge
    layers: [{ src: art, img: { top: '8%', left: '8%', width: '84%', height: '84%' } }],
  }
  return {
    tone,
    label: name,
    href: '#kateqoriyalar',
    content: <EntryCard type="Xidmət" name={name} note={note} visual={visual} tone={tone} />,
  }
}

/** A Figma card that already stands for something to open, now with its link. */
const linked = (label: string, target: Pick<ArcCard, 'href'>): LinkCard => ({
  ...pictureCards.find((card) => card.label === label)!,
  ...target,
})

/**
 * V-6: every card opens something — a life event, a category, an agency or a service. The cards that
 * showed figures, bills or the AI assistant are categories, agencies and a service here.
 * There are no detail pages yet, so `#kateqoriyalar`, `#heyat-hadiseleri` and `#qurumlar` open that tab of the
 * catalog below, and `#odenisler` leads to the payments block.
 * Colours alternate photo, dark blue, blue, white; no two neighbours match, the last and the first included.
 */
export const linkCards: ArcCard[] = [
  linked('Təqaüdə çıxıram', { href: '#heyat-hadiseleri' }),
  category('dark', 'Təhsil'),
  category('brand', 'Kommunal', '#odenisler'),
  agency('white', 'Daxili İşlər Nazirliyi'),
  linked('Övladım dünyaya gəldi', { href: '/kabinet' }),
  service('dark', 'Şəxsiyyət vəsiqəsi', 'Verilmə və dəyişdirmə', lifeEvent3d['Şəxsiyyət vəsiqəsi alıram']),
  linked('Müraciət et', { href: '#kateqoriyalar' }),
  linked('Avtomobil aldım', { href: '#heyat-hadiseleri' }),
  category('white', 'Sağlamlıq'),
  linked('Ailə qururam', { href: '#heyat-hadiseleri' }),
  agency('white', 'Ədliyyə Nazirliyi'),
].map((card, i) => ({ ...card, angle: (i - 5) * 10.5 }))

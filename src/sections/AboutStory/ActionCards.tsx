import search from '../../assets/icons/search.svg'
import { Avatar } from '../../components/Avatar/Avatar'
import { Lozenge } from '../../components/Lozenge/Lozenge'
import { MaskIcon } from '../../components/MaskIcon/MaskIcon'
import { govLogos, utilityBills } from '../../data/homeV2'
import { cx } from '../../lib/cx'
import s from './ActionCards.module.css'

/** A check that draws itself when `--p` passes `at`. */
function Check({ at }: { at: number }) {
  return (
    <span className={s.check} style={{ '--at': at } as React.CSSProperties}>
      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M3 7.4 5.8 10 11 4.4" pathLength={1} />
      </svg>
    </span>
  )
}

const at = (value: number) => ({ '--at': value }) as React.CSSProperties

const results = [
  { title: 'Məhkumluq haqqında arayış', agency: 'Daxili İşlər Nazirliyi', logo: govLogos.din },
  { title: 'Doğum haqqında şəhadətnamə', agency: 'Ədliyyə Nazirliyi', logo: govLogos.edliyye },
  { title: 'Əmək pensiyasının təyin edilməsi', agency: 'DSMF', logo: govLogos.dsmf },
]

/** What searching looks like. All four cards play forward and back with `--p` (0…1), set by the stage. */
export function SearchCard() {
  return (
    <>
      <div className={s.field}>
        <MaskIcon src={search} size={20} className={s.fieldIcon} />
        <span className={s.query}>arayış lazımdır</span>
      </div>
      <ul className={s.rows}>
        {results.map(({ title, agency, logo }, i) => (
          <li key={title} className={cx(s.row, s.appear)} style={at(0.45 + i * 0.12)}>
            <Avatar size={40} logo={logo} />
            <span className={s.lines}>
              <span className={s.title}>{title}</span>
              <span className={s.meta}>{agency}</span>
            </span>
          </li>
        ))}
      </ul>
    </>
  )
}

export function ApplyCard() {
  return (
    <>
      <div className={s.head}>
        <span className={s.lines}>
          <span className={s.title}>Yaşayış yeri üzrə arayış</span>
          <span className={s.meta}>Daxili İşlər Nazirliyi</span>
        </span>
      </div>
      <ul className={s.rows}>
        {['Şəxsi məlumatlar', 'Ünvan', 'Təsdiq'].map((step, i) => (
          <li key={step} className={cx(s.row, s.plate)}>
            <span className={cx(s.title, s.grow)}>{step}</span>
            <Check at={0.15 + i * 0.2} />
          </li>
        ))}
      </ul>
      <div className={s.progress}>
        <span />
      </div>
    </>
  )
}

export function PayCard() {
  return (
    <>
      <ul className={s.rows}>
        {utilityBills.map(({ name, amount, logo }, i) => (
          <li key={name} className={s.row}>
            <Avatar size={40} logo={logo} />
            <span className={cx(s.title, s.grow)}>{name}</span>
            <span className={s.amount}>{amount}</span>
            <Check at={0.2 + i * 0.18} />
          </li>
        ))}
      </ul>
      <div className={s.total}>
        <span className={s.meta}>Komissiya 0,00 ₼</span>
        <span className={s.sum}>49,00 ₼</span>
      </div>
    </>
  )
}

export function TrackCard() {
  return (
    <>
      <div className={s.head}>
        <span className={s.lines}>
          <span className={s.title}>Yaşayış yeri üzrə arayış</span>
          <span className={s.meta}>№ 2026-113870</span>
        </span>
      </div>
      <ol className={s.steps}>
        {['Göndərildi', 'İcrada', 'Hazırdır'].map((step, i) => (
          <li key={step} style={at(0.1 + i * 0.3)}>
            <span className={cx(s.title, s.grow)}>{step}</span>
            {i === 2 && (
              <span className={s.appear} style={at(0.72)}>
                <Lozenge type="positive">Yükləyə bilərsiniz</Lozenge>
              </span>
            )}
          </li>
        ))}
      </ol>
    </>
  )
}

import { useMemo, useState, type CSSProperties } from 'react'
import chevronDown from '../../../assets/icons/chevron-down.svg'
import { Dropdown } from '../../../components/Dropdown/Dropdown'
import { Lozenge } from '../../../components/Lozenge/Lozenge'
import { MaskIcon } from '../../../components/MaskIcon/MaskIcon'
import { matches, SearchField } from '../../../components/SearchField/SearchField'
import { formatManat } from '../../../data/cabinet'
import {
  historyCategories,
  historyEvents,
  historyTypeOf,
  historyTypes,
  historyYears,
  paymentKinds,
  type HistoryCategory,
  type HistoryEvent,
  type HistoryType,
  type PaymentKind,
} from '../../../data/history'
import { cx } from '../../../lib/cx'
import s from './History.module.css'

const MONTHS = ['Yanvar', 'Fevral', 'Mart', 'Aprel', 'May', 'İyun', 'İyul', 'Avqust', 'Sentyabr', 'Oktyabr', 'Noyabr', 'Dekabr']

const ALL = { id: 'all' as const, label: 'Hamısı' }
const typeOptions = [ALL, ...(Object.keys(historyTypes) as HistoryType[]).map((id) => ({ id, label: historyTypes[id] }))]
/** Only the categories documents come in: payments and permissions are types of their own, and "Sənədlər" would repeat the type. */
const documentCategories = new Set(historyEvents.filter((event) => historyTypeOf(event) === 'senedler').map((event) => event.category))
const categoryOptions = [
  ALL,
  ...(Object.keys(historyCategories) as HistoryCategory[])
    .filter((id) => id !== 'senedler' && documentCategories.has(id))
    .map((id) => ({ id, label: historyCategories[id].label })),
]
const kindOptions = [ALL, ...(Object.keys(paymentKinds) as PaymentKind[]).map((id) => ({ id, label: paymentKinds[id] }))]
const yearOptions = [{ id: 'all', label: 'Bütün illər' }, ...historyYears.map((year) => ({ id: year, label: year }))]

/** "2026-12" → months since year 0, to find the quiet months between two groups. */
const monthIndex = (date: string) => Number(date.slice(0, 4)) * 12 + Number(date.slice(5, 7)) - 1
const monthName = (index: number) => `${MONTHS[index % 12]} ${Math.floor(index / 12)}`
const dayLabel = (event: HistoryEvent) => `${Number(event.date.slice(8, 10))} ${MONTHS[Number(event.date.slice(5, 7)) - 1].toLowerCase()}, ${event.time}`

type Month = { index: number; events: HistoryEvent[] }
type Year = { year: string; months: Month[]; count: number }

function group(events: HistoryEvent[]): Year[] {
  const years: Year[] = []
  for (const event of events) {
    const year = event.date.slice(0, 4)
    let y = years[years.length - 1]
    if (!y || y.year !== year) years.push((y = { year, months: [], count: 0 }))
    const index = monthIndex(event.date)
    let m = y.months[y.months.length - 1]
    if (!m || m.index !== index) y.months.push((m = { index, events: [] }))
    m.events.push(event)
    y.count++
  }
  return years
}

/** Tarixçəm: every action of the citizen on one timeline — by year and month, filtered by type, then by what that type has, and by year. */
export function HistoryView() {
  // Ödənişlər → "Ödəniş tarixçəsi · Hamısı" opens here as `#odenisler`: all payments.
  const [type, setType] = useState<HistoryType | 'all'>(() => (window.location.hash === '#odenisler' ? 'odenisler' : 'all'))
  // The second filter: Sənədlər have a category, Ödənişlər a kind, İcazələr nothing.
  const [category, setCategory] = useState<HistoryCategory | 'all'>('all')
  const [kind, setKind] = useState<PaymentKind | 'all'>('all')
  const [year, setYear] = useState('all')
  const [query, setQuery] = useState('')

  const events = useMemo(
    () =>
      historyEvents.filter(
        (event) =>
          matches(query, event.title, event.meta, historyCategories[event.category].label) &&
          (year === 'all' || event.date.startsWith(year)) &&
          (type === 'all' || historyTypeOf(event) === type) &&
          (category === 'all' || event.category === category) &&
          (kind === 'all' || event.payment?.kind === kind),
      ),
    [type, category, kind, year, query],
  )
  const years = group(events)

  const changeType = (next: HistoryType | 'all') => {
    setType(next)
    setCategory('all')
    setKind('all')
  }

  const reset = () => {
    changeType('all')
    setYear('all')
    setQuery('')
  }

  return (
    <>
      <header className={s.header}>
        <h1 className={s.title}>Tarixçəm</h1>
        <SearchField label="Əməliyyatlarda axtar" placeholder="Əməliyyatlarda axtar..." value={query} onChange={setQuery} className={s.search} />
        <div role="group" aria-label="Filtrlər" className={s.filters}>
          <Dropdown label="Növ" value={type} options={typeOptions} onChange={changeType} surface="page" />
          {type === 'senedler' && <Dropdown label="Kateqoriya" value={category} options={categoryOptions} onChange={setCategory} surface="page" />}
          {type === 'odenisler' && <Dropdown label="Ödəniş növü" value={kind} options={kindOptions} onChange={setKind} surface="page" />}
          <Dropdown label="İl" value={year} options={yearOptions} onChange={setYear} surface="page" align="end" className={s.yearFilter} />
          <p className="visually-hidden" aria-live="polite">
            {events.length} əməliyyat
          </p>
        </div>
      </header>

      <div id="tarixce-siyahi">
        {years.length === 0 ? (
          <div className={s.empty}>
            <p className={s.emptyTitle}>Bu filtrə uyğun əməliyyat yoxdur</p>
            <button type="button" className={s.textButton} onClick={reset}>
              Filtrləri sıfırla
            </button>
          </div>
        ) : (
          <ol className={s.timeline}>
            {years.map((y, yi) => {
              const prev = years[yi - 1]
              const prevIndex = prev?.months[prev.months.length - 1].index
              return (
                <li key={y.year} className={s.year}>
                  {prevIndex !== undefined && <Gap from={prevIndex} to={y.months[0].index} />}
                  <h2 className={s.yearTitle}>
                    {y.year}
                    <span className={s.yearCount}>{y.count} əməliyyat</span>
                  </h2>
                  <ol className={s.months}>
                    {y.months.map((m, mi) => (
                      <li key={m.index} className={s.month}>
                        {mi > 0 && <Gap from={y.months[mi - 1].index} to={m.index} />}
                        <h3 className={s.monthTitle}>{MONTHS[m.index % 12]}</h3>
                        <ol className={s.events}>
                          {m.events.map((event) => (
                            <Event key={event.id} event={event} />
                          ))}
                        </ol>
                      </li>
                    ))}
                  </ol>
                </li>
              )
            })}
          </ol>
        )}
      </div>
    </>
  )
}

/** Quiet months between two groups — a dashed stretch of the line. */
function Gap({ from, to }: { from: number; to: number }) {
  const first = to + 1
  const last = from - 1
  if (last < first) return null
  const year = (i: number) => Math.floor(i / 12)
  const label =
    first === last ? monthName(first) : year(first) === year(last) ? `${MONTHS[first % 12]} – ${monthName(last)}` : `${monthName(first)} – ${monthName(last)}`
  return (
    <p className={s.gap}>
      <span className={s.gapLine} aria-hidden="true" />
      {label} · əməliyyat olmayıb
    </p>
  )
}

function Event({ event }: { event: HistoryEvent }) {
  // An order still in progress shows its stages open (Figma 536:1088), finished ones fold them away.
  const [open, setOpen] = useState(() => event.steps?.some((step) => step.current) ?? false)
  const category = historyCategories[event.category]
  const done = event.steps?.filter((step) => step.date && !step.current).length ?? 0
  const stepsId = `${event.id}-merheleler`
  return (
    <li className={s.event} style={{ '--accent': category.color, '--tint': category.tint } as CSSProperties}>
      <span className={s.node} aria-hidden="true">
        <MaskIcon src={category.icon} size={20} />
      </span>
      <article className={s.card} aria-labelledby={`${event.id}-basliq`}>
        <div className={s.cardMain}>
          <div className={s.cardText}>
            <p className={s.when}>
              <time dateTime={`${event.date}T${event.time}`}>{dayLabel(event)}</time>
              <span className={s.dot} aria-hidden="true" />
              <span className={s.category}>{event.payment ? paymentKinds[event.payment.kind] : category.label}</span>
            </p>
            <h4 id={`${event.id}-basliq`} className={s.eventTitle}>
              {event.title}
            </h4>
            <p className={s.meta}>{event.meta}</p>
          </div>
          <div className={s.trailing}>
            {event.payment && <span className={s.amount}>−{formatManat(event.payment.amount)}</span>}
            {event.status && <Lozenge type={event.status.type}>{event.status.label}</Lozenge>}
          </div>
        </div>
        {event.steps && (
          <>
            <button type="button" className={s.toggle} aria-expanded={open} aria-controls={stepsId} onClick={() => setOpen(!open)}>
              <span className={s.progress} aria-hidden="true">
                <span style={{ width: `${(done / event.steps.length) * 100}%` }} />
              </span>
              {open ? 'Mərhələləri gizlət' : `Mərhələlər · ${done}/${event.steps.length}`}
              <MaskIcon src={chevronDown} size={16} className={cx(s.toggleIcon, open && s.toggleOpen)} />
            </button>
            <ol id={stepsId} hidden={!open} className={s.steps}>
              {event.steps.map((step) => {
                const state = step.current ? 'current' : step.date ? 'done' : 'todo'
                return (
                  <li key={step.label} className={cx(s.step, s[state])} aria-current={step.current ? 'step' : undefined}>
                    <span className={s.stepDot} aria-hidden="true" />
                    <span className={s.stepLabel}>{step.label}</span>
                    <span className={s.stepDate}>{step.date ?? 'Gözlənilir'}</span>
                  </li>
                )
              })}
            </ol>
          </>
        )}
      </article>
    </li>
  )
}

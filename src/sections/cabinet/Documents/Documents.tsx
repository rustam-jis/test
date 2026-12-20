import { useCallback, useEffect, useRef, useState } from 'react'
import chevronLeft from '../../../assets/cabinet/icons/chevron-left.svg'
import iconFile from '../../../assets/cabinet/icons/file-text-24.svg'
import chevronRight from '../../../assets/icons/chevron-right.svg'
import plus from '../../../assets/v2/plus.svg'
import { Button } from '../../../components/Button/Button'
import { Counter } from '../../../components/Counter/Counter'
import { IconBig } from '../../../components/IconBig/IconBig'
import { IconButton } from '../../../components/IconButton/IconButton'
import { ListFields, ListItem, ListItems } from '../../../components/ListItem/ListItem'
import { Lozenge, type LozengeType } from '../../../components/Lozenge/Lozenge'
import { MaskIcon } from '../../../components/MaskIcon/MaskIcon'
import { Tabs } from '../../../components/Tabs/Tabs'
import { TextButton } from '../../../components/TextButton/TextButton'
import { cabinetUser } from '../../../data/cabinet'
import {
  documentHref,
  documentRequests,
  documentsBase,
  documentTypes,
  idCardHref,
  idCards,
  NEW,
  pendingCount,
  typeHref,
  type CitizenDocument,
  type DocumentCategory,
  type DocumentType,
  type IdCard,
} from '../../../data/documents'
import { cx } from '../../../lib/cx'
import { CopyButton } from '../CategoryHub/HubCard'
import { matches, SearchField } from '../../../components/SearchField/SearchField'
import { Card, ExpiredCard, PageHeader, PageIntro, PageTitle } from '../PageParts/PageParts'
import s from './Documents.module.css'

const lozengeOf: Record<CitizenDocument['state'], LozengeType> = { pending: 'warning', active: 'positive', expired: 'negative' }

const root = { label: 'Sənədlərim', href: documentsBase }

/* ── Sənədlərim ───────────────────────────────────────── */

/** `kabinet / vəsiqə kartı` — tinted card with two copyable values. On the document's own page it has no "Ətraflı". */
function IdCardView({ card, details = true }: { card: IdCard; details?: boolean }) {
  return (
    <article className={s.idCard}>
      <div className={cx(s.idPlate, s[card.color])}>
        <div className={s.idHead}>
          <div className={s.idText}>
            <h3 className={s.idTitle}>{card.title}</h3>
            <p className={s.idValidity}>{card.validity}</p>
          </div>
          <span className={s.photo} aria-hidden="true">
            <img src={cabinetUser.photo} alt="" style={cabinetUser.photoCrop} />
          </span>
        </div>
        <dl className={s.idFacts}>
          {card.facts.map((fact) => (
            <div key={fact.label} className={s.idFact}>
              <dt>{fact.label}</dt>
              <dd>
                {fact.value}
                <CopyButton value={fact.value} label={fact.label} />
              </dd>
            </div>
          ))}
        </dl>
        <div className={s.idActions}>
          <Button href="#" size="small" aria-label={`${card.title} — QR paylaş`}>
            QR paylaş
          </Button>
          {details && (
            <a href={idCardHref(card)} className={s.details} aria-label={`${card.title} — ətraflı`}>
              Ətraflı
              <MaskIcon src={chevronRight} size={20} />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

function IdCards() {
  const rowRef = useRef<HTMLUListElement>(null)
  const [edges, setEdges] = useState({ start: true, end: false })

  const update = useCallback(() => {
    const row = rowRef.current
    if (row) setEdges({ start: row.scrollLeft <= 1, end: row.scrollLeft + row.clientWidth >= row.scrollWidth - 1 })
  }, [])

  useEffect(() => {
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [update])

  /** One click moves the row by one card and its 12px gap. */
  const scroll = (dir: 1 | -1) => {
    const row = rowRef.current
    const card = row?.firstElementChild
    if (row && card) row.scrollBy({ left: dir * (card.clientWidth + 12), behavior: 'smooth' })
  }

  return (
    <section aria-labelledby="sened-vesiqeler" className={s.ids}>
      <div className={s.idsHeader}>
        <PageTitle id="sened-vesiqeler">Vəsiqələr</PageTitle>
        <div className={s.arrows}>
          <IconButton icon={chevronLeft} label="Əvvəlki vəsiqələr" size="small" disabled={edges.start} onClick={() => scroll(-1)} />
          <IconButton icon={chevronRight} label="Növbəti vəsiqələr" size="small" disabled={edges.end} onClick={() => scroll(1)} />
        </div>
      </div>
      <ul ref={rowRef} className={s.idsRow} onScroll={update}>
        {idCards.map((card) => (
          <li key={card.id}>
            <IdCardView card={card} />
          </li>
        ))}
      </ul>
    </section>
  )
}

/** Sənədlərim (Figma 512:1994): title and search, Vəsiqələr, Sənəd müraciətlərim and "Sənəd sifariş et" — the seven document types (plain rows, not links). */
export function DocumentsHome() {
  const [query, setQuery] = useState('')
  const requests = documentRequests.filter((request) => matches(query, request.title, request.meta))
  const types = documentTypes.filter((type) => matches(query, type.title, type.subtitle))
  return (
    <>
      <PageIntro title="Sənədlərim">
        <SearchField label="Sənəd axtar" placeholder="Sənəd axtar..." value={query} onChange={setQuery} />
      </PageIntro>
      {!query && <IdCards />}
      {requests.length > 0 && (
        <Card id="sened-muracietler" title="Sənəd müraciətlərim">
          <ListItems>
            {requests.map((request) => (
              <ListItem
                key={request.href}
                href={request.href}
                icon={request.icon}
                title={request.title}
                subtitle={request.meta}
                status={<Lozenge type={request.done ? 'positive' : 'warning'}>{request.status}</Lozenge>}
              />
            ))}
          </ListItems>
        </Card>
      )}
      {types.length > 0 && (
        <section aria-labelledby="sened-sifaris" className={s.order}>
          <div className={s.orderHeader}>
            <PageTitle id="sened-sifaris">Sənəd sifariş et</PageTitle>
          </div>
          <Card>
            <ListItems>
              {types.map((type) => {
                const count = pendingCount(type)
                return (
                  <ListItem
                    key={type.id}
                    icon={type.icon}
                    title={type.title}
                    subtitle={type.subtitle}
                    chevron={false}
                    counter={
                      count > 0 && (
                        <>
                          <Counter value={count} sentiment="warning" />
                          <span className="visually-hidden">{count} sənəd gözləyir</span>
                        </>
                      )
                    }
                  />
                )
              })}
            </ListItems>
          </Card>
        </section>
      )}
      {query && requests.length === 0 && types.length === 0 && <p className={s.searchEmpty}>“{query}” üzrə sənəd tapılmadı</p>}
    </>
  )
}

/* ── Sənəd növü ───────────────────────────────────────── */

/** The open category lives in the URL (`#emlak`), so "Yeni …" and the back button keep it. */
function useCategory(type: DocumentType): [DocumentCategory, (id: string) => void] {
  const fromUrl = () => type.categories.find((category) => window.location.hash === `#${category.id}`) ?? type.categories[0]
  const [category, setCategory] = useState(fromUrl)
  const select = (id: string) => {
    setCategory(type.categories.find((item) => item.id === id)!)
    window.history.replaceState(null, '', `#${id}`)
  }
  return [category, select]
}

type Direction = 'all' | 'given' | 'received'

function DocumentRows({ type, category, documents, label }: { type: DocumentType; category: DocumentCategory; documents: CitizenDocument[]; label: string }) {
  return (
    <ListItems label={label}>
      {documents.map((document) => (
        <ListItem
          key={document.id}
          href={documentHref(type, document)}
          icon={category.icon}
          title={document.title}
          subtitle={document.meta}
          status={<Lozenge type={lozengeOf[document.state]}>{document.status}</Lozenge>}
        />
      ))}
    </ListItems>
  )
}

/** One type: category tabs, the given / received filter, current documents and the closed "Müddəti bitmiş" list. */
export function DocumentTypeView({ type }: { type: DocumentType }) {
  const [category, selectCategory] = useCategory(type)
  const [direction, setDirection] = useState<Direction>('all')

  const shown = category.documents.filter((document) => direction === 'all' || document.direction === direction)
  const current = shown.filter((document) => document.state !== 'expired')
  const expired = shown.filter((document) => document.state === 'expired')
  const tabbed = type.categories.length > 1
  const newHref = `${typeHref(type)}/${NEW}#${category.id}`
  const panelId = 'sened-siyahisi'

  return (
    <>
      <PageHeader
        links={[root]}
        title={type.title}
        action={
          type.create && (
            <Button href={newHref} iconLeft={plus}>
              {type.create.label}
            </Button>
          )
        }
      />
      <Card>
        {tabbed && <Tabs label="Kateqoriya" items={type.categories} value={category.id} onChange={selectCategory} panelId={panelId} />}
        <div id={panelId} role={tabbed ? 'tabpanel' : undefined} aria-labelledby={tabbed ? `${panelId}-${category.id}` : undefined}>
          {type.filters && (
            <div role="group" aria-label="Filtr" className={s.filters}>
              {([['all', 'Hamısı'], ['given', type.filters.given], ['received', type.filters.received]] as [Direction, string][]).map(([id, label]) => (
                <button key={id} type="button" aria-pressed={direction === id} className={cx(s.chip, direction === id && s.chipActive)} onClick={() => setDirection(id)}>
                  {label}
                </button>
              ))}
            </div>
          )}
          {current.length > 0 ? (
            <DocumentRows type={type} category={category} documents={current} label={type.title} />
          ) : (
            <div className={s.empty}>
              <IconBig src={type.icon} />
              <p className={s.emptyText}>{direction === 'all' ? type.create?.empty : 'Bu filtrə uyğun aktiv sənəd yoxdur'}</p>
              {type.create && (
                <Button href={newHref} variant="secondary" iconLeft={plus}>
                  {type.create.label} yarat
                </Button>
              )}
            </div>
          )}
        </div>
      </Card>
      {expired.length > 0 && (
        <ExpiredCard count={expired.length}>
          <DocumentRows type={type} category={category} documents={expired} label="Müddəti bitmiş" />
        </ExpiredCard>
      )}
    </>
  )
}

/** "Yeni …" — the kinds of document that can be ordered, by category. */
export function NewDocumentView({ type }: { type: DocumentType }) {
  const [category, selectCategory] = useCategory(type)
  const panelId = 'yeni-sened'
  return (
    <>
      <PageHeader links={[root, { label: type.title, href: `${typeHref(type)}#${category.id}` }]} title={type.create!.label} />
      <Card>
        <Tabs label="Kateqoriya" items={type.categories} value={category.id} onChange={selectCategory} panelId={panelId} />
        <div id={panelId} role="tabpanel" aria-labelledby={`${panelId}-${category.id}`}>
          <ListItems>
            {category.templates.map((template) => (
              <ListItem key={template} href="#" icon={iconFile} title={template} />
            ))}
          </ListItems>
        </div>
      </Card>
    </>
  )
}

/* ── Detallar ─────────────────────────────────────────── */

export function DocumentDetails({ type, category, document }: { type: DocumentType; category: DocumentCategory; document: CitizenDocument }) {
  const { step } = document
  return (
    <>
      <PageHeader
        links={[root, { label: type.title, href: type.categories.length > 1 ? `${typeHref(type)}#${category.id}` : typeHref(type) }]}
        title={document.title}
        status={<Lozenge type={lozengeOf[document.state]}>{document.status}</Lozenge>}
      />
      <Card>
        {step && (
          <div className={s.step}>
            <p className={s.stepText}>
              Mərhələ {step.current} / {step.total} · {step.label}
            </p>
            <span className={s.bars} aria-hidden="true">
              {Array.from({ length: step.total }, (_, i) => (
                <span key={i} className={cx(s.bar, i < step.current && s.barDone)} />
              ))}
            </span>
          </div>
        )}
        <ListFields fields={document.fields} />
      </Card>
    </>
  )
}

export function IdCardDetails({ card }: { card: IdCard }) {
  return (
    <>
      <PageHeader links={[root]} title={card.title} />
      {/* Vəsiqə detalı (Figma 513:2508): one white card — tinted header with the photo, every field in two columns, QR paylaş */}
      <article className={s.idDetail} aria-labelledby="vesiqe-basliq">
        <div className={cx(s.idDetailHead, s[card.color])}>
          <span className={s.idDetailPhoto} aria-hidden="true">
            <img src={cabinetUser.photo} alt="" style={cabinetUser.photoCrop} />
          </span>
          <div className={s.idText}>
            <h2 id="vesiqe-basliq" className={s.idDetailTitle}>
              {card.title}
            </h2>
            <p className={s.idValidity}>{card.validity}</p>
          </div>
        </div>
        <ListFields fields={[...card.facts, ...card.fields]} className={s.idDetailFields} />
        <div className={s.idDetailActions}>
          <Button href="#" size="small" aria-label={`${card.title} — QR paylaş`}>
            QR paylaş
          </Button>
        </div>
      </article>
    </>
  )
}

export function DocumentNotFound() {
  return (
    <>
      <PageHeader links={[root]} title="Sənəd tapılmadı" />
      <Card>
        <div className={s.empty}>
          <IconBig src={iconFile} />
          <p className={s.emptyText}>Bu ünvanda sənəd yoxdur</p>
          <TextButton href={documentsBase}>Sənədlərimə qayıt</TextButton>
        </div>
      </Card>
    </>
  )
}

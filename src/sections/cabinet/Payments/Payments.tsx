import { useState, type CSSProperties } from 'react'
import chevronRight from '../../../assets/icons/chevron-right.svg'
import iconPlus from '../../../assets/cabinet/icons/plus-24.svg'
import { ListItem, ListItems } from '../../../components/ListItem/ListItem'
import { LoadError } from '../../../components/LoadError/LoadError'
import { Lozenge } from '../../../components/Lozenge/Lozenge'
import { MaskIcon } from '../../../components/MaskIcon/MaskIcon'
import { matches, SearchField } from '../../../components/SearchField/SearchField'
import { Bar, SkeletonRows } from '../../../components/Skeleton/Skeleton'
import { TextButton } from '../../../components/TextButton/TextButton'
import { formatManat } from '../../../data/cabinet'
import {
  cardsHref,
  morePaymentCategories,
  paidHistoryHref,
  paymentCategories,
  templateGroups,
  templateHref,
  templatesHref,
  type Payment,
  type PaymentCategory,
} from '../../../data/cabinetPayments'
import { demoQuery, usePayments } from '../../../lib/payments'
import { useCardLoad } from '../../../lib/useCardLoad'
import { Card, PageHead, PageIntro, PageTitle } from '../PageParts/PageParts'
import { CardRows, CardsEmpty, NEW_CARD } from './Cards'
import { HistoryEmpty, PayeeMark, PaymentRow, paymentsCrumb, Receipt } from './PaidHistory'
import s from './Payments.module.css'

/** Accent → its tint token (accent/*-tint in tokens.css). */
const tintOf: Record<PaymentCategory['accent'], string> = {
  orange: '--palette-orange-alpha',
  green: '--palette-green-alpha',
  cyan: '--palette-dodger-alpha',
  blue: '--palette-sirab-alpha',
  teal: '--palette-sapphire-alpha',
  red: '--palette-red-alpha',
  purple: '--palette-purple-alpha',
  magenta: '--palette-rubby-red-alpha',
}

/** Ödənişlər: payments by template and category, the history of paid ones and the saved bank cards. */
export function PaymentsView() {
  const [payment, setPayment] = useState<Payment | null>(null)
  const [query, setQuery] = useState('')
  const load = useCardLoad('odenisler')

  return (
    <>
      <PageIntro title="Ödənişlər" compact>
        <SearchField label="Ödəniş axtar" placeholder="Ödəniş axtar..." value={query} onChange={setQuery} />
      </PageIntro>

      <div className={s.panel} data-load-card tabIndex={-1} aria-busy={load.status === 'loading'}>
        {load.status === 'loading' ? (
          <PaymentsSkeleton />
        ) : load.status === 'error' ? (
          <Card>
            <LoadError subject="Ödənişlər" onRetry={load.retry} layout="wide" />
          </Card>
        ) : (
          <>
            <PayTab query={query} />
            <div className={s.pair}>
              <HistoryTab query={query} onOpen={setPayment} />
              {!query && <CardsTab />}
            </div>
          </>
        )}
      </div>

      <Receipt payment={payment} onClose={() => setPayment(null)} />
    </>
  )
}

/** Figma 724:54307: the same boxes, so little moves when the data comes. */
function PaymentsSkeleton() {
  const tiles = (n: number) => Array.from({ length: n }, (_, i) => i)
  return (
    <>
      <span className="visually-hidden">Yüklənir</span>
      <div className={s.categories}>
        <TemplatesHeader />
        <div aria-hidden="true" className={s.templateGrid}>
          {tiles(SHOWN_TEMPLATES).map((i) => (
            <div key={i} className={s.templateCard}>
              <Bar width={48} height={48} />
              <span className={s.templateText}>
                <Bar width={104} height={12} line={24} />
                <Bar width={148} height={10} line={20} />
              </span>
              <Bar width={84} height={24} />
            </div>
          ))}
        </div>
      </div>
      <div className={s.categories}>
        <CategoriesHeader />
        <div aria-hidden="true" className={s.categoryGrid}>
          {tiles(paymentCategories.length).map((i) => (
            <div key={i} className={s.category}>
              <Bar width={48} height={48} />
              <span className={s.categoryText}>
                <Bar width="60%" height={12} line={24} />
                <Bar width="85%" height={10} line={20} />
                <Bar width="40%" height={8} line={16} />
              </span>
            </div>
          ))}
        </div>
        <div aria-hidden="true" className={s.moreGrid}>
          {tiles(morePaymentCategories.length).map((i) => (
            <div key={i} className={s.moreCategory}>
              <Bar width={40} height={40} />
              <span className={s.skeletonText}>
                <Bar width="70%" height={12} line={20} />
                <Bar width="50%" height={8} line={16} />
              </span>
            </div>
          ))}
        </div>
      </div>
      <div className={s.pair}>
        <Card id="tarixce" title="Ödəniş tarixçəsi">
          <div className={s.cardDay}>
            <Bar width={88} height={8} line={16} />
          </div>
          <SkeletonRows rows={RECENT_PAYMENTS} kind="amount" />
        </Card>
        <Card id="kartlar" title="Kartlarım">
          <SkeletonRows rows={3} kind="card" />
        </Card>
      </div>
    </>
  )
}

function TemplatesHeader() {
  return (
    <div className={s.categoriesHeader}>
      <PageTitle id="sablonlarim">Şablonlarım</PageTitle>
      <TextButton href={templatesHref} iconRight={chevronRight}>
        Hamısı
      </TextButton>
    </div>
  )
}

function CategoriesHeader() {
  return (
    <div className={s.categoriesHeader}>
      <PageTitle id="odenis-kateqoriyalar">Kateqoriyalar</PageTitle>
    </div>
  )
}

/** Şablonlarım shows the first four; "Hamısı" opens the Şablonlar page. */
const SHOWN_TEMPLATES = 4

function PayTab({ query }: { query: string }) {
  const { templates } = usePayments()
  const shownTemplates = templates.filter((item) => matches(query, item.name, item.number))
  const shownCategories = paymentCategories.filter((item) => matches(query, item.label, item.providers))
  const shownMore = morePaymentCategories.filter((item) => matches(query, item.label, item.providers))
  return (
    <>
      {shownTemplates.length > 0 && (
        <section aria-labelledby="sablonlarim" className={s.categories}>
          <TemplatesHeader />
          <ul className={s.templateGrid}>
            {shownTemplates.slice(0, SHOWN_TEMPLATES).map((item) => (
              <li key={item.id}>
                <a href={templateHref(item)} className={s.templateCard}>
                  <PayeeMark payee={item} size={48} />
                  <span className={s.templateText}>
                    <span className={s.templateName}>{item.name}</span>
                    <span className={s.templateNumber}>{item.group === 'Kommunal' ? `Abonent: ${item.number}` : item.number}</span>
                  </span>
                  {item.debt ? (
                    <Lozenge type="warning">{formatManat(item.debt)} borc</Lozenge>
                  ) : (
                    <Lozenge type="positive">Borc yoxdur</Lozenge>
                  )}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}
      {(shownCategories.length > 0 || shownMore.length > 0) && (
        <section aria-labelledby="odenis-kateqoriyalar" className={s.categories}>
          <CategoriesHeader />
          {shownCategories.length > 0 && (
          <ul className={s.categoryGrid}>
            {shownCategories.map((item) => (
              <li key={item.id}>
                <a href={item.href} className={s.category} style={{ '--accent': `var(--color-accent-${item.accent})`, '--tint': `var(${tintOf[item.accent]})` } as CSSProperties}>
                  <span className={s.categoryIcon} aria-hidden="true">
                    <MaskIcon src={item.icon} size={24} />
                  </span>
                  <span className={s.categoryText}>
                    <span className={s.categoryName}>{item.label}</span>
                    <span className={s.categoryProviders}>{item.providers}</span>
                    <span className={s.categoryCount}>{item.count}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
          )}
          {/* The rest, smaller: four in a row, name and count */}
          {shownMore.length > 0 && (
            <ul className={s.moreGrid} aria-label="Digər kateqoriyalar">
              {shownMore.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className={s.moreCategory}
                    style={{ '--accent': `var(--color-accent-${item.accent})`, '--tint': `var(${tintOf[item.accent]})` } as CSSProperties}
                  >
                    <span className={s.moreIcon} aria-hidden="true">
                      <MaskIcon src={item.icon} size={20} />
                    </span>
                    <span className={s.categoryText}>
                      <span className={s.moreName}>{item.label}</span>
                      <span className={s.categoryCount}>{item.count}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </>
  )
}

/** The latest three payments; "Hamısı" opens all of them (Ödənişlər › Tarixçə). */
const RECENT_PAYMENTS = 3

function HistoryTab({ query, onOpen }: { query: string; onOpen: (payment: Payment) => void }) {
  const { payments } = usePayments()
  const recent = payments.filter((item) => matches(query, item.name)).slice(0, RECENT_PAYMENTS)
  const days = [...new Set(recent.map((item) => item.date))]
  if (payments.length === 0 && !query) {
    return (
      <Card id="tarixce" title="Ödəniş tarixçəsi">
        <HistoryEmpty />
      </Card>
    )
  }
  if (recent.length === 0) return null
  return (
    <Card
      id="tarixce"
      title="Ödəniş tarixçəsi"
      action={
        <TextButton href={paidHistoryHref} iconRight={chevronRight}>
          Hamısı
        </TextButton>
      }
    >
      {days.map((day) => (
        <section key={day} aria-label={day}>
          <h3 className={s.cardDay}>{day}</h3>
          <ListItems>
              {recent
                .filter((item) => item.date === day)
                .map((item) => (
                  <PaymentRow key={item.id} payment={item} onOpen={onOpen} />
                ))}
          </ListItems>
        </section>
      ))}
    </Card>
  )
}

/** A card opens its settings on the Kartlar page, "Yeni kart əlavə et" opens the form there. */
function CardsTab() {
  const { cards } = usePayments()
  const newCardHref = `${cardsHref}${demoQuery}#${NEW_CARD}`
  return (
    <Card id="kartlar" title="Kartlarım">
      {cards.length === 0 ? (
        <CardsEmpty add={{ href: newCardHref }} />
      ) : (
        <>
          <CardRows cards={cards} href={(card) => `${cardsHref}${demoQuery}#${card.id}`} />
          <div className={s.addCard}>
            <a href={newCardHref} className={s.addLink}>
              <MaskIcon src={iconPlus} size={20} />
              Yeni kart əlavə et
            </a>
          </div>
        </>
      )}
    </Card>
  )
}

/** Şablonlar — every saved payment, by group; a debt shows as a red lozenge. */
export function TemplatesView() {
  const { templates } = usePayments()
  return (
    <>
      <PageHead links={[paymentsCrumb]} title="Şablonlar" />
      <div className={s.groups}>
        {templateGroups.map((group) => (
          <Card key={group} id={`sablon-${group.toLowerCase()}`} title={group}>
            <ListItems>
              {templates
                .filter((item) => item.group === group)
                .map((item) => (
                  <ListItem
                    key={item.id}
                    href={templateHref(item)}
                    leading={<PayeeMark payee={item} />}
                    title={item.title}
                    subtitle={item.number}
                    status={item.debt ? <Lozenge type="negative">{formatManat(item.debt)}</Lozenge> : undefined}
                  />
                ))}
            </ListItems>
          </Card>
        ))}
      </div>
    </>
  )
}

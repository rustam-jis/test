import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import closeIcon from '../../../assets/icons/close.svg'
import chevronRight from '../../../assets/icons/chevron-right.svg'
import iconPencil from '../../../assets/cabinet/icons/pencil-line-24.svg'
import iconPlus from '../../../assets/cabinet/icons/plus-24.svg'
import iconRepeat from '../../../assets/cabinet/icons/repeat-2-24.svg'
import iconShare from '../../../assets/cabinet/icons/share-2-24.svg'
import iconTrash from '../../../assets/cabinet/icons/trash-2-24.svg'
import iconWarning from '../../../assets/cabinet/icons/message-circle-warning-24.svg'
import { Avatar } from '../../../components/Avatar/Avatar'
import { IconButton } from '../../../components/IconButton/IconButton'
import { ListItem, ListItems } from '../../../components/ListItem/ListItem'
import { Lozenge } from '../../../components/Lozenge/Lozenge'
import { MaskIcon } from '../../../components/MaskIcon/MaskIcon'
import { TextButton } from '../../../components/TextButton/TextButton'
import { formatManat } from '../../../data/cabinet'
import { historyHref } from '../../../data/history'
import {
  bankCards,
  morePaymentCategories,
  paymentCategories,
  payments,
  paymentsHref,
  templateGroups,
  templates,
  templatesHref,
  utilities,
  type BankCard,
  type Payee,
  type PaymentCategory,
  type Payment,
} from '../../../data/cabinetPayments'
import { matches, SearchField } from '../../../components/SearchField/SearchField'
import { Card, PageHeader, PageIntro, PageTitle } from '../PageParts/PageParts'
import { cx } from '../../../lib/cx'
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

/** Kit avatar type=logo (or monogram) for a payee. */
function PayeeMark({ payee, size = 40 }: { payee: Payee; size?: 40 | 56 | 72 }) {
  return <Avatar size={size} logo={payee.logo} initials={payee.initials} />
}

/** Ödənişlər: payments by template and category, the history of paid ones and the saved bank cards. */
export function PaymentsView() {
  const [payment, setPayment] = useState<Payment | null>(null)
  const [card, setCard] = useState<BankCard | null>(null)
  const [query, setQuery] = useState('')

  return (
    <>
      <PageIntro title="Ödənişlər">
        <SearchField label="Ödəniş axtar" placeholder="Ödəniş axtar..." value={query} onChange={setQuery} />
      </PageIntro>

      {/* The mobile app's segmented control (Ödənişlər / Tarixçə / Kartlarım) is one long page on the web: all three open, one after another. */}
      <div className={s.panel}>
        <PayTab query={query} />
        <div className={s.pair}>
          <HistoryTab query={query} onOpen={setPayment} />
          {!query && <CardsTab onOpen={setCard} />}
        </div>
      </div>

      <Sheet open={payment !== null} label="odenis-detal" onClose={() => setPayment(null)} className={s.receiptBody}>
        {payment && (
          <>
            <div className={s.sheetClose}>
              <IconButton icon={closeIcon} label="Bağla" bg="gray" onClick={() => setPayment(null)} />
            </div>
            <div className={s.receipt}>
              <PayeeMark payee={payment} size={72} />
              <span className={s.receiptName}>{payment.name}</span>
              <h2 id="odenis-detal" className={s.amount}>
                {formatManat(payment.amount)}
              </h2>
            </div>
            <ul className={s.fields}>
              <ListItem title="RRN" value={payment.rrn} chevron={false} />
              <ListItem title="Kart" value={payment.card} chevron={false} />
              <ListItem title="Ödəniş tarixi" value={`${payment.date}, ${payment.time}`} chevron={false} />
            </ul>
            <div className={s.box}>
              <ListItems label="Əməliyyatlar">
                <ListItem href="#" icon={iconShare} title="Qəbzi paylaş" />
                <ListItem href="#" icon={iconRepeat} title="Təkrar ödə" />
                <ListItem href="#" icon={iconWarning} title="Xətanı bildir" />
              </ListItems>
            </div>
          </>
        )}
      </Sheet>

      <Sheet open={card !== null} label="kart-parametrleri" onClose={() => setCard(null)} className={s.cardBody}>
        {card && (
          <>
            <div className={s.sheetHead}>
              <div className={s.sheetTitle}>
                <h2 id="kart-parametrleri" className={s.sheetHeading}>
                  Kart parametrləri
                </h2>
                <span className={s.sheetCaption}>
                  {card.bank} **{card.last4}
                </span>
              </div>
              <IconButton icon={closeIcon} label="Bağla" bg="gray" onClick={() => setCard(null)} />
            </div>
            <ListItems label="Kart əməliyyatları" framed>
              <ListItem href="#" icon={iconPencil} title="Kartın adını dəyiş" />
              <ListItem href="#" icon={iconTrash} title="Kartı sil" />
            </ListItems>
          </>
        )}
      </Sheet>
    </>
  )
}

/** Şablonlarım shows the first four; "Hamısı" opens the Şablonlar page. */
const SHOWN_TEMPLATES = 4

function PayTab({ query }: { query: string }) {
  const shownTemplates = templates.filter((item) => matches(query, item.name, item.number))
  const shownCategories = paymentCategories.filter((item) => matches(query, item.label, item.providers))
  const shownMore = morePaymentCategories.filter((item) => matches(query, item.label, item.providers))
  return (
    <>
      {shownTemplates.length > 0 && (
        <section aria-labelledby="sablonlarim" className={s.categories}>
          <div className={s.categoriesHeader}>
            <PageTitle id="sablonlarim">Şablonlarım</PageTitle>
            <TextButton href={templatesHref} iconRight={chevronRight}>
              Hamısı
            </TextButton>
          </div>
          <ul className={s.templateGrid}>
            {shownTemplates.slice(0, SHOWN_TEMPLATES).map((item) => (
              <li key={item.id}>
                <a href="#" className={s.templateCard}>
                  <Avatar size={48} logo={item.logo} initials={item.initials} className={item.logo ? s.bareLogo : undefined} />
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
          <div className={s.categoriesHeader}>
            <PageTitle id="odenis-kateqoriyalar">Kateqoriyalar</PageTitle>
          </div>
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

/** The latest four payments (Figma 540:1655); "Hamısı" opens all of them in Tarixçəm. */
const RECENT_PAYMENTS = 4

function HistoryTab({ query, onOpen }: { query: string; onOpen: (payment: Payment) => void }) {
  const recent = payments.filter((item) => matches(query, item.name)).slice(0, RECENT_PAYMENTS)
  const days = [...new Set(recent.map((item) => item.date))]
  if (recent.length === 0) return null
  return (
    <Card
      id="tarixce"
      title="Ödəniş tarixçəsi"
      action={
        <TextButton href={`${historyHref}#odenisler`} iconRight={chevronRight}>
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
                  <ListItem
                    key={item.id}
                    onClick={() => onOpen(item)}
                    leading={<PayeeMark payee={item} />}
                    title={item.name}
                    subtitle={item.time}
                    value={formatManat(item.amount)}
                    chevron={false}
                  />
                ))}
          </ListItems>
        </section>
      ))}
    </Card>
  )
}

function CardsTab({ onOpen }: { onOpen: (card: BankCard) => void }) {
  return (
    <Card id="kartlar" title="Kartlarım">
      <ListItems label="Bank kartlarım">
        {bankCards.map((item) => (
          <ListItem
            key={item.id}
            onClick={() => onOpen(item)}
            leading={<span aria-hidden="true" className={s.bankCard} style={{ background: item.color }} />}
            title={item.bank}
            subtitle={`**${item.last4}`}
          />
        ))}
      </ListItems>
      <div className={s.addCard}>
        <a href="#" className={s.addLink}>
          <MaskIcon src={iconPlus} size={20} />
          Yeni kart əlavə et
        </a>
      </div>
    </Card>
  )
}

/** A dialog on desktop, a sheet from the bottom on phones. */
function Sheet({ open, label, onClose, className, children }: { open: boolean; label: string; onClose: () => void; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])
  return (
    <dialog
      ref={ref}
      aria-labelledby={label}
      className={s.dialog}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className={cx(s.dialogBody, className)}>{children}</div>
    </dialog>
  )
}

const services = [{ label: 'Ödənişlər', href: paymentsHref }]

/** Şablonlar — every saved payment, by group; a debt shows as a red lozenge. */
export function TemplatesView() {
  return (
    <>
      <PageHeader links={services} title="Şablonlar" loose />
      {templateGroups.map((group) => (
        <Card key={group} id={`sablon-${group.toLowerCase()}`} title={group}>
          <ListItems>
            {templates
              .filter((item) => item.group === group)
              .map((item) => (
                <ListItem
                  key={item.id}
                  href="#"
                  leading={<PayeeMark payee={item} />}
                  title={item.title}
                  subtitle={item.number}
                  status={item.debt ? <Lozenge type="negative">{formatManat(item.debt)}</Lozenge> : undefined}
                />
              ))}
          </ListItems>
        </Card>
      ))}
    </>
  )
}

/** Kommunal — the utility providers to pay, as micro cards: the logo as a pictogram (rounded square), name and service. */
export function UtilitiesView() {
  return (
    <>
      <PageHeader links={services} title="Kommunal" />
      <ul className={s.utilityGrid} aria-label="Kommunal xidmətlər">
        {utilities.map((item) => (
          <li key={item.id}>
            <a href="#" className={s.utility}>
              <Avatar size={72} logo={item.logo} initials={item.initials} className={s.pictogram} />
              <span className={s.utilityText}>
                <span className={s.utilityName}>{item.name}</span>
                <span className={s.utilityKind}>{item.kind}</span>
              </span>
            </a>
          </li>
        ))}
      </ul>
    </>
  )
}


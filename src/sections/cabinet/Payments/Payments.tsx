import { useEffect, useRef, useState, type ReactNode } from 'react'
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
import { SegmentedControl } from '../../../components/SegmentedControl/SegmentedControl'
import { TextButton } from '../../../components/TextButton/TextButton'
import { formatManat } from '../../../data/cabinet'
import {
  bankCards,
  paymentCategories,
  payments,
  paymentsHref,
  paymentTabs,
  templateGroups,
  templates,
  templatesHref,
  utilities,
  type BankCard,
  type Payee,
  type Payment,
  type PaymentTab,
} from '../../../data/cabinetPayments'
import { Card, PageHeader } from '../PageParts/PageParts'
import s from './Payments.module.css'

const tabFromHash = (): PaymentTab => {
  const hash = window.location.hash.slice(1)
  return paymentTabs.some((tab) => tab.id === hash) ? (hash as PaymentTab) : 'odenisler'
}

/** Kit avatar type=logo (or monogram) for a payee. */
function PayeeMark({ payee, size = 40 }: { payee: Payee; size?: 40 | 56 }) {
  return <Avatar size={size} logo={payee.logo} initials={payee.initials} />
}

/** Ödənişlər: payments by template and category, the history of paid ones and the saved bank cards. */
export function PaymentsView() {
  const [tab, setTab] = useState<PaymentTab>(tabFromHash)
  const [payment, setPayment] = useState<Payment | null>(null)
  const [card, setCard] = useState<BankCard | null>(null)

  const choose = (id: PaymentTab) => {
    setTab(id)
    window.history.replaceState(null, '', id === 'odenisler' ? window.location.pathname : `#${id}`)
  }

  return (
    <>
      <header className={s.header}>
        <h1 className={s.title}>Ödənişlər</h1>
        <SegmentedControl label="Ödənişlər bölmələri" idPrefix="odenis" items={paymentTabs} value={tab} onChange={choose} variant="card" className={s.tabs} />
      </header>

      <div id={`odenis-panel-${tab}`} role="tabpanel" aria-labelledby={`odenis-tab-${tab}`} className={s.panel}>
        {tab === 'odenisler' && <PayTab />}
        {tab === 'tarixce' && <HistoryTab onOpen={setPayment} />}
        {tab === 'kartlar' && <CardsTab onOpen={setCard} />}
      </div>

      <Sheet open={payment !== null} label="odenis-detal" onClose={() => setPayment(null)}>
        {payment && (
          <>
            <div className={s.sheetClose}>
              <IconButton icon={closeIcon} label="Bağla" bg="gray" onClick={() => setPayment(null)} />
            </div>
            <div className={s.receipt}>
              <PayeeMark payee={payment} size={56} />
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
            <ListItems label="Əməliyyatlar">
              <ListItem href="#" icon={iconShare} title="Qəbzi paylaş" />
              <ListItem href="#" icon={iconRepeat} title="Təkrar ödə" />
              <ListItem href="#" icon={iconWarning} title="Xətanı bildir" />
            </ListItems>
          </>
        )}
      </Sheet>

      <Sheet open={card !== null} label="kart-parametrleri" onClose={() => setCard(null)}>
        {card && (
          <>
            <div className={s.sheetHead}>
              <div className={s.sheetTitle}>
                <h2 id="kart-parametrleri" className={s.sheetHeading}>
                  Kart parametrləri
                </h2>
                <span className={s.caption}>
                  {card.bank} **{card.last4}
                </span>
              </div>
              <IconButton icon={closeIcon} label="Bağla" bg="gray" onClick={() => setCard(null)} />
            </div>
            <ListItems label="Kart əməliyyatları">
              <ListItem href="#" icon={iconPencil} title="Kartın adını dəyiş" />
              <ListItem href="#" icon={iconTrash} title="Kartı sil" />
            </ListItems>
          </>
        )}
      </Sheet>
    </>
  )
}

function PayTab() {
  return (
    <>
      <Card
        id="sablonlarim"
        title="Şablonlarım"
        action={
          <TextButton href={templatesHref} iconRight={chevronRight}>
            Hamısı
          </TextButton>
        }
      >
        <ul className={s.templates}>
          {templates.map((item) => (
            <li key={item.id}>
              <a href="#" className={s.template}>
                <PayeeMark payee={item} size={56} />
                <span className={s.templateName}>{item.name}</span>
                <span className={s.templateNumber}>{item.number}</span>
              </a>
            </li>
          ))}
        </ul>
      </Card>
      <Card id="odenis-kateqoriyalar" title="Kateqoriyalar">
        <ListItems columns label="Ödəniş kateqoriyaları">
          {paymentCategories.map((item) => (
            <ListItem key={item.id} href={item.href} icon={item.icon} title={item.label} />
          ))}
        </ListItems>
      </Card>
    </>
  )
}

function HistoryTab({ onOpen }: { onOpen: (payment: Payment) => void }) {
  const days = [...new Set(payments.map((item) => item.date))]
  return (
    <>
      {days.map((day) => (
        <section key={day} aria-label={day} className={s.day}>
          <h2 className={s.dayTitle}>{day}</h2>
          <Card>
            <ListItems>
              {payments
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
          </Card>
        </section>
      ))}
    </>
  )
}

function CardsTab({ onOpen }: { onOpen: (card: BankCard) => void }) {
  return (
    <Card>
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
function Sheet({ open, label, onClose, children }: { open: boolean; label: string; onClose: () => void; children: ReactNode }) {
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
      <div className={s.dialogBody}>{children}</div>
    </dialog>
  )
}

const services = [{ label: 'Ödənişlər', href: paymentsHref }]

/** Şablonlar — every saved payment, by group; a debt shows as a red lozenge. */
export function TemplatesView() {
  return (
    <>
      <PageHeader links={services} title="Şablonlar" />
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

/** Kommunal — the utility providers to pay. */
export function UtilitiesView() {
  return (
    <>
      <PageHeader links={services} title="Kommunal" />
      <Card>
        <ListItems label="Kommunal xidmətlər">
          {utilities.map((item) => (
            <ListItem key={item.id} href="#" leading={<PayeeMark payee={item} />} title={item.name} />
          ))}
        </ListItems>
      </Card>
    </>
  )
}


import { useState } from 'react'
import closeIcon from '../../../assets/icons/close.svg'
import folderIcon from '../../../assets/cabinet/icons/folder-28.svg'
import iconRepeat from '../../../assets/cabinet/icons/repeat-24.svg'
import iconShare from '../../../assets/cabinet/icons/share-2-24.svg'
import iconWarning from '../../../assets/cabinet/icons/message-circle-warning-24.svg'
import { Avatar } from '../../../components/Avatar/Avatar'
import { EmptyState } from '../../../components/EmptyState/EmptyState'
import { IconButton } from '../../../components/IconButton/IconButton'
import { ListItem, ListItems } from '../../../components/ListItem/ListItem'
import { formatManat } from '../../../data/cabinet'
import { paymentsHref, templateHref, templates, type Payee, type Payment } from '../../../data/cabinetPayments'
import { usePayments } from '../../../lib/payments'
import { Card, PageHead } from '../PageParts/PageParts'
import { Sheet, SheetActions } from './Sheet'
import s from './Payments.module.css'

export const paymentsCrumb = { label: 'Ödənişlər', href: paymentsHref }

/** Kit avatar type=logo (or monogram) for a payee. */
export function PayeeMark({ payee, size = 40 }: { payee: Payee; size?: 40 | 48 | 72 }) {
  return <Avatar size={size} logo={payee.logo} initials={payee.initials} className={payee.initials ? s.monogram : undefined} />
}

export function PaymentRow({ payment, onOpen }: { payment: Payment; onOpen: (payment: Payment) => void }) {
  return (
    <ListItem onClick={() => onOpen(payment)} leading={<PayeeMark payee={payment} />} title={payment.name} subtitle={payment.time} value={formatManat(payment.amount)} chevron={false} />
  )
}

export function HistoryEmpty({ tall }: { tall?: boolean }) {
  return <EmptyState tall={tall} icon={folderIcon} title="Ödəniş tarixçəsi yoxdur" note="İlk ödənişinizi etdikdən sonra əməliyyatlar burada görünəcək." />
}

/** Ödənişlər › Tarixçə (Figma 707:43365): every payment, one card per day. */
export function PaidHistoryView() {
  const [opened, setOpened] = useState<Payment | null>(null)
  const { payments } = usePayments()
  const days = [...new Set(payments.map((item) => item.date))]
  return (
    <>
      <PageHead links={[paymentsCrumb]} title="Tarixçə" />
      <div className={s.days}>
        {days.length === 0 && (
          <Card>
            <HistoryEmpty tall />
          </Card>
        )}
        {days.map((day) => (
          <section key={day} aria-label={day} className={s.day}>
            <h2 className={s.dayTitle}>{day}</h2>
            <Card>
              <ListItems>
                {payments
                  .filter((item) => item.date === day)
                  .map((item) => (
                    <PaymentRow key={item.id} payment={item} onOpen={setOpened} />
                  ))}
              </ListItems>
            </Card>
          </section>
        ))}
      </div>
      <Receipt payment={opened} onClose={() => setOpened(null)} />
    </>
  )
}

/** Ödəniş detalı (Figma 688:38708). */
export function Receipt({ payment, onClose }: { payment: Payment | null; onClose: () => void }) {
  const template = payment?.template ? templates.find(({ id }) => id === payment.template) : undefined
  return (
    <Sheet open={payment !== null} label="odenis-detal" onClose={onClose} className={s.receiptBody}>
      {payment && (
        <>
          <div className={s.sheetClose}>
            <IconButton icon={closeIcon} label="Bağla" bg="gray" onClick={onClose} />
          </div>
          <div className={s.receipt}>
            <PayeeMark payee={payment} size={72} />
            <span className={s.receiptName}>{payment.name}</span>
            <h2 id="odenis-detal" className={s.amount}>
              {formatManat(payment.amount)}
            </h2>
          </div>
          <div className={s.receiptDetails}>
            <ul className={s.fields}>
              <ListItem title="RRN" value={payment.rrn} chevron={false} />
              <ListItem title="Kart" value={payment.card} chevron={false} />
              <ListItem title="Ödəniş tarixi" value={`${payment.date}, ${payment.time}`} chevron={false} />
            </ul>
            <SheetActions
              label="Əməliyyatlar"
              actions={[
                { icon: iconShare, title: 'Qəbzi paylaş', href: '#' },
                { icon: iconRepeat, title: 'Təkrar ödə', href: template ? templateHref(template) : '#' },
                { icon: iconWarning, title: 'Xətanı bildir', href: '#' },
              ]}
            />
          </div>
        </>
      )}
    </Sheet>
  )
}

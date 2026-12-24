import { useState } from 'react'
import fileText from '../../../assets/cabinet/icons/file-text-24.svg'
import { Avatar } from '../../../components/Avatar/Avatar'
import { Button } from '../../../components/Button/Button'
import { Dropdown } from '../../../components/Dropdown/Dropdown'
import { IconBig } from '../../../components/IconBig/IconBig'
import { Lozenge } from '../../../components/Lozenge/Lozenge'
import { formatManat, paymentDebts, recentApplications } from '../../../data/cabinet'
import { historyCategories, historyEvents, historyTypeOf, historyTypes, paymentKinds, type HistoryType } from '../../../data/history'
import { useCardLoad } from '../../../lib/useCardLoad'
import { CabinetCard, CardRow } from '../CabinetCard/CabinetCard'
import s from './Activity.module.css'

const typeOptions = (Object.keys(historyTypes) as HistoryType[]).map((id) => ({ id, label: historyTypes[id] }))
/** "2026-12-05" → "05.12.2026" */
const shortDate = (date: string) => date.split('-').reverse().join('.')
/** The three latest actions of one type in Tarixçəm. */
const latest = (type: HistoryType) => historyEvents.filter((event) => historyTypeOf(event) === type).slice(0, 3)

/** Son müraciətlər — the latest documents, payments or permissions, chosen with the pill in the header (the types of Tarixçəm). */
export function RecentApplications() {
  const [type, setType] = useState<HistoryType>('senedler')
  const load = useCardLoad('muracietler')
  return (
    <CabinetCard
      load={load}
      skeletonRows={3}
      id="kabinet-muracietler"
      title="Son müraciətlər"
      action={<Dropdown label="Növ" hideLabel align="end" value={type} options={typeOptions} onChange={setType} />}
    >
      {type === 'senedler'
        ? recentApplications.map((item) => (
            <CardRow
              key={item.id}
              href={item.href}
              leading={<IconBig src={fileText} />}
              title={item.title}
              meta={item.meta}
              trailing={<Lozenge type={item.statusType}>{item.status}</Lozenge>}
            />
          ))
        : latest(type).map((event) => (
            <CardRow
              key={event.id}
              href={event.href ?? '#'}
              leading={<IconBig src={historyCategories[event.category].icon} />}
              title={event.title}
              meta={`${event.payment ? paymentKinds[event.payment.kind] : event.meta.split(' · ')[0]} · ${shortDate(event.date)}`}
              trailing={
                event.payment ? (
                  <span className={s.amount}>{formatManat(event.payment.amount)}</span>
                ) : (
                  event.status && <Lozenge type={event.status.type}>{event.status.label}</Lozenge>
                )
              }
            />
          ))}
    </CabinetCard>
  )
}

/** Ödəniş borcları — provider logo, title + meta, amount; "Hamısını ödə" at the bottom. */
export function PaymentDebts() {
  const total = paymentDebts.reduce((sum, debt) => sum + debt.amount, 0)
  const load = useCardLoad('borclar')
  return (
    <CabinetCard
      load={load}
      skeletonRows={paymentDebts.length}
      id="kabinet-borclar"
      title="Ödəniş borcları"
      footer={
        <Button href="#" size="large" className={s.pay}>
          Hamısını ödə · {formatManat(total)}
        </Button>
      }
    >
      {paymentDebts.map((debt) => (
        <CardRow
          key={debt.id}
          href={debt.href}
          leading={<Avatar size={40} logo={debt.logo} />}
          title={debt.title}
          meta={debt.meta}
          trailing={<span className={s.amount}>{formatManat(debt.amount)}</span>}
        />
      ))}
    </CabinetCard>
  )
}

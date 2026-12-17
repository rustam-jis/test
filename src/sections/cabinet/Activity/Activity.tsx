import fileText from '../../../assets/cabinet/icons/file-text-24.svg'
import { Avatar } from '../../../components/Avatar/Avatar'
import { Button } from '../../../components/Button/Button'
import { IconBig } from '../../../components/IconBig/IconBig'
import { Lozenge } from '../../../components/Lozenge/Lozenge'
import { formatManat, paymentDebts, recentApplications } from '../../../data/cabinet'
import { CabinetCard, CardRow } from '../CabinetCard/CabinetCard'
import s from './Activity.module.css'

/** Son müraciətlər — icon_big (file-text on brand tint), title + meta, status lozenge. */
export function RecentApplications() {
  return (
    <CabinetCard id="kabinet-muracietler" title="Son müraciətlər">
      {recentApplications.map((item) => (
        <CardRow
          key={item.id}
          href={item.href}
          leading={<IconBig src={fileText} />}
          title={item.title}
          meta={item.meta}
          trailing={<Lozenge type={item.statusType}>{item.status}</Lozenge>}
        />
      ))}
    </CabinetCard>
  )
}

/** Ödəniş borcları — provider logo, title + meta, amount; "Hamısını ödə" at the bottom. */
export function PaymentDebts() {
  const total = paymentDebts.reduce((sum, debt) => sum + debt.amount, 0)
  return (
    <CabinetCard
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

import { useRef } from 'react'
import { PaymentCard } from '../../components/PaymentCard/PaymentCard'
import { payments } from '../../data/payments'
import { useHashSection } from '../../lib/useHashSection'
import s from './Payments.module.css'

/** Home V-6 · payments: large title with a short explanation, then the provider cards. Kit `block / payments` (7207:3169). `#odenisler` leads here. */
export function Payments() {
  const section = useRef<HTMLElement>(null)
  useHashSection(section, (id) => id === 'odenisler')

  return (
    <section ref={section} tabIndex={-1} className={s.section} aria-labelledby="payments-title">
      <div data-fade className={s.header}>
        <h2 id="payments-title" className={s.title}>
          Bütün ödənişlər bir yerdə
        </h2>
        <p className={s.subtitle}>
          Kommunal, mobil, dövlət rüsumları və cərimələr: təminatçını seçin, abonent kodunu daxil edin və komissiyasız
          ödəyin.
        </p>
      </div>
      <ul data-fade-items className={s.grid}>
        {payments.map(({ name, href, logo }) => (
          <li key={name}>
            <PaymentCard name={name} href={href} logo={logo} />
          </li>
        ))}
      </ul>
    </section>
  )
}

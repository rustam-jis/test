import { useEffect, useRef, useState, type FormEvent, type ReactNode } from 'react'
import check36 from '../../../assets/cabinet/icons/check-36.svg'
import iconCard from '../../../assets/cabinet/icons/credit-card-24.svg'
import iconDownload from '../../../assets/cabinet/icons/download-20.svg'
import radioOff from '../../../assets/cabinet/icons/radio-off.svg'
import radioOn from '../../../assets/cabinet/icons/radio-on.svg'
import { Alert } from '../../../components/Alert/Alert'
import { BankCardMark } from '../../../components/BankCardMark/BankCardMark'
import { Button } from '../../../components/Button/Button'
import { Checkbox } from '../../../components/Checkbox/Checkbox'
import { Chip } from '../../../components/Chip/Chip'
import { IconBig } from '../../../components/IconBig/IconBig'
import { ListFields, ListItem, ListItems } from '../../../components/ListItem/ListItem'
import { MaskIcon } from '../../../components/MaskIcon/MaskIcon'
import { Stepper } from '../../../components/Stepper/Stepper'
import { TextField } from '../../../components/TextField/TextField'
import { formatManat } from '../../../data/cabinet'
import {
  CODE_LENGTH,
  findSubscriber,
  mainCard,
  paymentsHref,
  subscriberAddress,
  utilitiesHref,
  type BankCard,
  type Payment,
  type Subscriber,
  type Utility,
} from '../../../data/cabinetPayments'
import { cx } from '../../../lib/cx'
import { addCard, addPayment, formatDay, formatTime, usePayments } from '../../../lib/payments'
import { PageHead, PageTitle } from '../PageParts/PageParts'
import { NewCardSheet, SecureNote } from './Cards'
import { CodeHelp } from './CodeHelp'
import { PayeeMark, paymentsCrumb } from './PaidHistory'
import s from './Payments.module.css'

const steps = ['Abonent', 'Məbləğ və üsul', 'Təsdiq']
const quickAmounts = [20, 50, 100]
const COMMISSION = 0
const NEW = 'yeni'

type Done = { payment: Payment; subscriber: Subscriber; method: BankCard; number: string }

/**
 * Paying a provider (Figma 713:6196 → 704:2965 → 705:3184): find the subscriber, choose the amount and the card, done.
 * `?sablon=qaz` starts from a saved code; the code itself stays out of the address.
 */
export function UtilityPaymentView({ utility }: { utility: Utility }) {
  const { templates, addedCards, hasMainCard } = usePayments()
  const saved = templates.filter((item) => item.utility === utility.id)
  const cards = hasMainCard ? [mainCard, ...addedCards] : addedCards

  const [start] = useState(() => {
    const id = new URLSearchParams(window.location.search).get('sablon')
    const template = saved.find((item) => item.id === id)
    return template ? findSubscriber(template.number, template.debt) : null
  })
  const [code, setCode] = useState(start?.code ?? '')
  const [subscriber, setSubscriber] = useState(start)
  const [notFound, setNotFound] = useState(false)
  const [amountText, setAmountText] = useState(start?.debt ? start.debt.toFixed(2) : '')
  const [method, setMethod] = useState(cards[0]?.id ?? NEW)
  const [email, setEmail] = useState(false)
  const [addingCard, setAddingCard] = useState(false)
  const [done, setDone] = useState<Done | null>(null)

  const amount = subscriber ? Number(amountText.replace(',', '.')) || 0 : 0

  const look = (value: string) => {
    const found = findSubscriber(value, saved.find((item) => item.number === value)?.debt)
    setCode(value)
    setSubscriber(found)
    setNotFound(!found)
    setAmountText(found?.debt ? found.debt.toFixed(2) : '')
  }

  const pay = (card: BankCard) => {
    if (!subscriber || amount <= 0) return
    const now = new Date()
    const random = (length: number) => String(Math.floor(Math.random() * 9 * 10 ** (length - 1)) + 10 ** (length - 1))
    const template = saved.find((item) => item.number === subscriber.code)
    const tail = random(6)
    const payment: Payment = {
      id: `o${now.getTime()}`,
      template: template?.id,
      name: template?.name ?? utility.name,
      date: formatDay(now),
      time: formatTime(now),
      amount,
      rrn: random(10),
      card: `${card.bank} **${card.last4}`,
      logo: utility.logo,
      // The kit has no logo for this one
      initials: utility.logo ? undefined : 'MK',
    }
    addPayment(payment, amount >= subscriber.debt ? template : undefined)
    setDone({
      payment,
      subscriber,
      method: card,
      number: `MG-${String(now.getFullYear()).slice(2)}${String(now.getMonth() + 1).padStart(2, '0')}-${tail.slice(0, 3)} ${tail.slice(3)}`,
    })
  }

  const submit = () => {
    const card = cards.find(({ id }) => id === method)
    if (card) pay(card)
    else setAddingCard(true)
  }

  return (
    <>
      <PageHead
        links={[paymentsCrumb, { label: 'Kommunal', href: utilitiesHref }]}
        title={utility.name}
        subtitle={utility.service}
        aside={<Stepper steps={steps} current={done ? steps.length + 1 : subscriber ? 2 : 1} doneLabel="Ödəniş tamamlandı" />}
        mark={
          utility.icon ? (
            <span className={cx(s.headIcon, s.headIconBrand)}>
              <MaskIcon src={utility.icon} size={24} />
            </span>
          ) : (
            <span className={s.headLogo}>
              <PayeeMark payee={utility} size={48} />
            </span>
          )
        }
      />

      {done ? (
        <Success done={done} utility={utility} />
      ) : (
        <div className={s.columns}>
          <div className={cx(s.mainColumn, s.stack)}>
            <SubscriberCard
              code={code}
              subscriber={subscriber}
              notFound={notFound}
              onCode={(value) => {
                setCode(value.replace(/\D/g, '').slice(0, CODE_LENGTH))
                setSubscriber(null)
                setNotFound(false)
              }}
              onCheck={() => look(code)}
            />
            {!subscriber && saved.length > 0 && (
              <section aria-labelledby="sablon-kodlar" className={s.sideCard}>
                <div className={s.sideTitle}>
                  <PageTitle id="sablon-kodlar">Şablon abonent kodları</PageTitle>
                </div>
                <div className={s.plainRows}>
                  <ListItems>
                    {saved.map((item) => (
                      <ListItem key={item.id} onClick={() => look(item.number)} leading={<PayeeMark payee={item} />} title={`Ev · ${item.name}`} subtitle={`${item.number} · ${subscriberAddress}`} />
                    ))}
                  </ListItems>
                </div>
              </section>
            )}
            {subscriber && (
              <>
                <section aria-labelledby="odenis-meblegi" className={s.formCard}>
                  <PageTitle id="odenis-meblegi" small>Ödəniş məbləği</PageTitle>
                  <div className={s.field}>
                    <TextField
                      label="Məbləğ (₼)"
                      placeholder="0.00"
                      inputMode="decimal"
                      autoComplete="off"
                      value={amountText}
                      onChange={(value) => /^\d{0,5}([.,]\d{0,2})?$/.test(value) && setAmountText(value)}
                    />
                    <div role="group" aria-label="Sürətli məbləğ" className={s.quick}>
                      {[...(subscriber.debt ? [subscriber.debt] : []), ...quickAmounts].map((value, i) => {
                        const isDebt = i === 0 && subscriber.debt > 0
                        return (
                          <Chip key={isDebt ? 'borc' : value} type={isDebt ? 'red' : 'white'} selected={amount === value} onClick={() => setAmountText(value.toFixed(2))}>
                            {isDebt ? `${formatManat(value)} · borc` : `${value} ₼`}
                          </Chip>
                        )
                      })}
                    </div>
                  </div>
                  <p className={s.hint}>Artıq ödənilən məbləğ növbəti ayın hesabına keçirilir.</p>
                </section>

                <section aria-labelledby="odenis-usulu" className={s.formCard}>
                  <PageTitle id="odenis-usulu" small>Ödəniş üsulu</PageTitle>
                  <div role="radiogroup" aria-labelledby="odenis-usulu" className={s.methods}>
                    {cards.map((card) => (
                      <Method
                        key={card.id}
                        checked={method === card.id}
                        onChoose={() => setMethod(card.id)}
                        leading={<BankCardMark color={card.color} />}
                        title={card.bank}
                        note={`•••• ${card.last4}${card.id === mainCard.id ? ' · Əsas kart' : ''}`}
                      />
                    ))}
                    <Method checked={method === NEW} onChoose={() => setMethod(NEW)} leading={<IconBig src={iconCard} />} title="Yeni kart ilə ödə" note="Visa, Mastercard" />
                  </div>
                  <div className={s.email}>
                    <Checkbox checked={email} onChange={setEmail} label="Qəbzi e-poçtama göndər" />
                    <span aria-hidden="true" onClick={() => setEmail(!email)}>
                      Qəbzi e-poçtama göndər
                    </span>
                  </div>
                </section>
              </>
            )}
          </div>

          <div className={s.sideColumn}>
            <aside aria-labelledby="odenis-xulasesi" className={s.summary}>
              <div className={s.summaryTitle}>
                <PageTitle id="odenis-xulasesi" small>Ödəniş xülasəsi</PageTitle>
              </div>
              <Facts
                className={s.summaryFacts}
                facts={[
                  ...(subscriber
                    ? ([
                        ['Təchizatçı', utility.name],
                        ['Abonent kodu', subscriber.code],
                      ] as [string, string][])
                    : []),
                  ['Məbləğ', amount > 0 ? formatManat(amount) : undefined],
                  ['Komissiya', subscriber ? formatManat(COMMISSION) : undefined],
                ]}
              />
              <div className={s.summaryFooter}>
                <div className={s.total}>
                  <span>Cəmi:</span>
                  <span className={s.totalValue}>{formatManat(amount + COMMISSION)}</span>
                </div>
                <Button size="large" disabled={amount <= 0} onClick={submit}>
                  {amount > 0 ? `Ödə · ${formatManat(amount + COMMISSION)}` : 'Ödə'}
                </Button>
                <SecureNote>Ödəniş 3D Secure ilə qorunur</SecureNote>
                <Alert tone="positive" title="Ödəniş dərhal qeydə alınır">Məbləğ 1 iş günü ərzində təchizatçının hesabında əks olunur.</Alert>
              </div>
            </aside>
            {/* Only while the code is being looked for */}
            {!subscriber && <CodeHelp />}
          </div>
        </div>
      )}

      <NewCardSheet
        open={addingCard}
        onClose={() => setAddingCard(false)}
        onAdd={(card) => {
          addCard(card)
          setAddingCard(false)
          pay(card)
        }}
      />
    </>
  )
}

function SubscriberCard({ code, subscriber, notFound, onCode, onCheck }: { code: string; subscriber: Subscriber | null; notFound: boolean; onCode: (value: string) => void; onCheck: () => void }) {
  const ready = code.length === CODE_LENGTH
  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (ready) onCheck()
  }
  return (
    <section aria-labelledby="abonent-melumatlari" className={s.formCard}>
      <PageTitle id="abonent-melumatlari" small>Abonent məlumatları</PageTitle>
      <form className={s.field} onSubmit={submit}>
        <TextField
          label="Abonent kodu"
          placeholder="10 rəqəmli kodu daxil edin"
          inputMode="numeric"
          autoComplete="off"
          value={code}
          error={notFound ? 'Abonent tapılmadı. Kodu yoxlayıb yenidən cəhd edin.' : undefined}
          onChange={onCode}
        />
        <Button type="submit" size="large" disabled={!ready}>
          Yoxla
        </Button>
      </form>
      {!subscriber && <p className={s.hint}>Abonent kodu kommunal qəbzin yuxarı hissəsində, “Abonent kodu” sətrində qeyd olunur.</p>}
      <div role="status" className={s.foundStatus}>
        {subscriber && (
          <ListFields
            compact
            className={s.found}
            fields={[
              { label: 'Abonent', value: subscriber.name },
              { label: 'Ünvan', value: subscriber.address },
              { label: 'Tarif', value: subscriber.tariff },
              { label: 'Cari borc', value: formatManat(subscriber.debt) },
            ]}
          />
        )}
      </div>
    </section>
  )
}

/** Kit list_item with a radio, in a frame of its own: 1px, or 2px brand when chosen. */
function Method({ checked, onChoose, leading, title, note }: { checked: boolean; onChoose: () => void; leading: ReactNode; title: string; note: string }) {
  return (
    <label className={cx(s.method, checked && s.methodOn)}>
      <input type="radio" name="odenis-usulu" className="visually-hidden" checked={checked} onChange={onChoose} />
      {leading}
      <span className={s.methodText}>
        <span className={s.methodTitle}>{title}</span>
        <span className={s.methodNote}>{note}</span>
      </span>
      <MaskIcon src={checked ? radioOn : radioOff} size={24} className={checked ? s.radioOn : s.radioOff} />
    </label>
  )
}

function Facts({ facts, className }: { facts: [string, string | undefined][]; className?: string }) {
  return (
    <dl className={cx(s.facts, className)}>
      {facts.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd className={value ? undefined : s.missing}>{value ?? '—'}</dd>
        </div>
      ))}
    </dl>
  )
}

function Success({ done: { payment, subscriber, method, number }, utility }: { done: Done; utility: Utility }) {
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    window.scrollTo(0, 0)
    heading.current?.focus({ preventScroll: true })
  }, [])
  return (
    <section aria-labelledby="odenis-ugurlu" className={s.success}>
      <span className={s.successMark}>
        <img src={check36} alt="" width={36} height={36} />
      </span>
      <div className={s.successText}>
        <h2 ref={heading} id="odenis-ugurlu" tabIndex={-1} className={s.successTitle}>
          Ödəniş uğurla tamamlandı
        </h2>
        <p className={s.successAmount}>{formatManat(payment.amount)}</p>
        <p className={s.successNote}>
          {utility.name} · Abonent kodu {subscriber.code}
        </p>
      </div>
      <Facts
        className={s.successFacts}
        facts={[
          ['Təchizatçı', utility.name],
          ['Abonent', subscriber.name],
          ['Ödəniş üsulu', `${method.bank} •••• ${method.last4}`],
          ['Komissiya', formatManat(COMMISSION)],
          ['Tarix', `${payment.date}, ${payment.time}`],
          ['Əməliyyat nömrəsi', number],
        ]}
      />
      <div className={s.successActions}>
        {/* The print view keeps only this card: "PDF kimi saxla" makes the receipt file */}
        <Button variant="secondary" size="large" iconLeft={iconDownload} onClick={() => window.print()}>
          Qəbzi yüklə
        </Button>
        <Button href={paymentsHref} size="large">
          Ödənişlərə qayıt
        </Button>
      </div>
    </section>
  )
}

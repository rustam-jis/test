import { useEffect, useRef, useState, type ReactNode } from 'react'
import check36 from '../../../assets/cabinet/icons/check-36.svg'
import circleCheck from '../../../assets/cabinet/icons/circle-check-20.svg'
import iconCard from '../../../assets/cabinet/icons/credit-card-24.svg'
import iconDownload from '../../../assets/cabinet/icons/download-20.svg'
import radioOff from '../../../assets/cabinet/icons/radio-off.svg'
import radioOn from '../../../assets/cabinet/icons/radio-on.svg'
import { Alert } from '../../../components/Alert/Alert'
import { BankCardMark } from '../../../components/BankCardMark/BankCardMark'
import { Button } from '../../../components/Button/Button'
import { Checkbox } from '../../../components/Checkbox/Checkbox'
import { Chip } from '../../../components/Chip/Chip'
import { GovAiPanel } from '../../../components/GovAi/GovAiPanel'
import { IconBig } from '../../../components/IconBig/IconBig'
import { ListFields, ListItem, ListItems } from '../../../components/ListItem/ListItem'
import { MaskIcon } from '../../../components/MaskIcon/MaskIcon'
import { Stepper } from '../../../components/Stepper/Stepper'
import { TextField } from '../../../components/TextField/TextField'
import { formatManat } from '../../../data/cabinet'
import {
  CODE_LENGTH,
  findSubscriber,
  isSlip,
  mainCard,
  MAX_AMOUNT,
  MIN_AMOUNT,
  paymentsHref,
  subscriberAddress,
  utilitiesHref,
  type BankCard,
  type Identification,
  type Payment,
  type Subscriber,
  type Template,
  type Utility,
} from '../../../data/cabinetPayments'
import { cx } from '../../../lib/cx'
import { addCard, addPayment, formatDay, formatTime, usePayments } from '../../../lib/payments'
import { PageHead, PageTitle } from '../PageParts/PageParts'
import { NewCardForm, SecureNote } from './Cards'
import { PayeeMark, paymentsCrumb } from './PaidHistory'
import { answers, helpFor, steps, type Situation } from './paymentHelp'
import s from './Payments.module.css'

const quickAmounts = [1, 3, 5, 10]
const COMMISSION = 0
const NEW = 'yeni'
/** This long without a step forward — GovAI offers help with finding the code. */
const STUCK_AFTER = 20_000

type Step = 'abonent' | 'mebleg' | 'kart'
type Done = { payment: Payment; subscriber: Subscriber; method: BankCard; number: string }

const manat = (text: string) => Number(text.replace(',', '.')) || 0

/**
 * Paying a provider, one step at a time in the main column: the subscriber's code → who it is and the amount → the card.
 * A finished step folds into a row with "Dəyiş". GovAI stands on the right through all of it and speaks to the situation.
 * `?sablon=qaz` starts from a saved code; the code itself stays out of the address.
 */
export function UtilityPaymentView({ utility }: { utility: Utility }) {
  const { templates, addedCards, hasMainCard } = usePayments()
  const saved = templates.filter((item) => item.utility === utility.id)
  const cards = hasMainCard ? [mainCard, ...addedCards] : addedCards

  const [start] = useState(() => {
    const id = new URLSearchParams(window.location.search).get('sablon')
    const template = saved.find((item) => item.id === id)
    return template ? findSubscriber(template.number, utility.identifications[0], template.debt) : null
  })
  const [step, setStep] = useState<Step>(start ? 'mebleg' : 'abonent')
  const [identification, setIdentification] = useState(utility.identifications[0])
  const [code, setCode] = useState(start?.code ?? '')
  const [subscriber, setSubscriber] = useState(start)
  const [notFound, setNotFound] = useState(false)
  const [stuck, setStuck] = useState(false)
  const [amountText, setAmountText] = useState(start?.debt ? start.debt.toFixed(2) : '')
  const [method, setMethod] = useState(cards[0]?.id ?? NEW)
  const [email, setEmail] = useState(false)
  const [done, setDone] = useState<Done | null>(null)

  const amount = manat(amountText)
  const validAmount = amount >= MIN_AMOUNT && amount <= MAX_AMOUNT

  // Typing starts the wait again: only someone who has stopped is stuck
  useEffect(() => {
    if (step !== 'abonent') return
    const timer = window.setTimeout(() => setStuck(true), STUCK_AFTER)
    return () => window.clearTimeout(timer)
  }, [step, code, identification])

  // The button that was pressed is gone: focus goes to the new step
  const section = useRef<HTMLElement>(null)
  const shown = useRef(step)
  useEffect(() => {
    if (shown.current === step) return
    shown.current = step
    section.current?.focus()
  }, [step])

  const type = (value: string) => {
    setCode(value.replace(/\D/g, '').slice(0, CODE_LENGTH))
    setNotFound(false)
  }

  const look = (value: string, by: Identification) => {
    const found = findSubscriber(value, by, saved.find((item) => item.number === value)?.debt)
    setIdentification(by)
    setCode(value)
    setNotFound(!found)
    if (!found) return
    // The same subscriber again: the amount already written stays
    if (found.code !== subscriber?.code) setAmountText(found.debt ? found.debt.toFixed(2) : '')
    setSubscriber(found)
    setStuck(false)
    setStep('mebleg')
  }
  // Saved codes are of the first kind
  const lookSaved = (item: Template) => look(item.number, utility.identifications[0])

  const pay = (card: BankCard) => {
    if (!subscriber || !validAmount) return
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

  const situation: Situation = done
    ? { step: 'hazir' }
    : step === 'abonent'
      ? { step, identification, stuck, notFound, meant: identification.kind === 'kod' ? saved.find((item) => isSlip(code, item.number)) : undefined, onMeant: lookSaved }
      : step === 'mebleg'
        ? { step, debt: subscriber?.debt ?? 0, amount }
        : { step, newCard: method === NEW }

  const chosen = cards.find(({ id }) => id === method)
  const number = done ? steps.length + 1 : { abonent: 1, mebleg: 2, kart: 3 }[step]
  const payLabel = `Ödə · ${formatManat(amount + COMMISSION)}`

  const beforePaying = (
    <>
      <div className={s.email}>
        <Checkbox checked={email} onChange={setEmail} label="Qəbzi e-poçtama göndər" />
        <span aria-hidden="true" onClick={() => setEmail(!email)}>
          Qəbzi e-poçtama göndər
        </span>
      </div>
      <div className={s.toPay}>
        <Facts
          facts={[
            ['Məbləğ', formatManat(amount)],
            ['Komissiya', formatManat(COMMISSION)],
          ]}
        />
        <div className={s.total}>
          <span>Cəmi:</span>
          <span className={s.totalValue}>{formatManat(amount + COMMISSION)}</span>
        </div>
      </div>
    </>
  )

  return (
    <>
      <PageHead
        links={[paymentsCrumb, { label: 'Kommunal', href: utilitiesHref }]}
        title={utility.name}
        subtitle={utility.service}
        aside={<Stepper steps={steps} current={number} doneLabel="Ödəniş tamamlandı" />}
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

      <div className={s.columns}>
        <div className={cx(s.mainColumn, s.stack)}>
          {done ? (
            <Success done={done} utility={utility} />
          ) : (
            <>
              {subscriber && step !== 'abonent' && (
                <ul aria-label="Tamamlanan addımlar" className={s.doneSteps}>
                  <DoneStep label={identification.field} value={`${subscriber.code} · ${subscriber.name}`} onEdit={() => setStep('abonent')} />
                  {step === 'kart' && <DoneStep label="Məbləğ" value={formatManat(amount)} onEdit={() => setStep('mebleg')} />}
                </ul>
              )}

              {step === 'abonent' && (
                <>
                  <section ref={section} tabIndex={-1} aria-labelledby="abonent-melumatlari" className={s.formCard}>
                    <PageTitle id="abonent-melumatlari" small>Abonent məlumatları</PageTitle>
                    <form
                      className={s.field}
                      onSubmit={(e) => {
                        e.preventDefault()
                        if (code.length === CODE_LENGTH) look(code, identification)
                      }}
                    >
                      {utility.identifications.length > 1 && (
                        <div role="group" aria-labelledby="identifikasiya-tipi" className={s.choice}>
                          <p id="identifikasiya-tipi" className={s.hint}>
                            İdentifikasiya tipi
                          </p>
                          <div className={s.quick}>
                            {utility.identifications.map((item) => (
                              <Chip
                                key={item.id}
                                selected={item.id === identification.id}
                                onClick={() => {
                                  setIdentification(item)
                                  setNotFound(false)
                                  // A code is a code for households and businesses; an application number is another number
                                  if (item.kind !== identification.kind) setCode('')
                                }}
                              >
                                {item.label}
                              </Chip>
                            ))}
                          </div>
                        </div>
                      )}
                      <TextField
                        label={identification.field}
                        placeholder={identification.kind === 'kod' ? '10 rəqəmli kodu daxil edin' : '10 rəqəmli nömrəni daxil edin'}
                        inputMode="numeric"
                        autoComplete="off"
                        value={code}
                        error={notFound ? (identification.kind === 'kod' ? 'Abonent tapılmadı. Kodu yoxlayın.' : 'Müraciət tapılmadı. Nömrəni yoxlayın.') : undefined}
                        onChange={type}
                      />
                      <Button type="submit" size="large" disabled={code.length !== CODE_LENGTH}>
                        Davam et
                      </Button>
                    </form>
                  </section>
                  {saved.length > 0 && (
                    <section aria-labelledby="sablon-kodlar" className={s.sideCard}>
                      <div className={s.sideTitle}>
                        <PageTitle id="sablon-kodlar">Şablon abonent kodları</PageTitle>
                      </div>
                      <div className={s.plainRows}>
                        <ListItems>
                          {saved.map((item) => (
                            <ListItem key={item.id} onClick={() => lookSaved(item)} leading={<PayeeMark payee={item} />} title={`Ev · ${item.name}`} subtitle={`${item.number} · ${subscriberAddress}`} />
                          ))}
                        </ListItems>
                      </div>
                    </section>
                  )}
                </>
              )}

              {step === 'mebleg' && subscriber && (
                <section ref={section} tabIndex={-1} aria-labelledby="odenis-meblegi" className={s.formCard}>
                  <PageTitle id="odenis-meblegi" small>Ödəniş məbləği</PageTitle>
                  <ListFields
                    compact
                    className={s.found}
                    fields={[
                      { label: 'Abonent', value: subscriber.name },
                      { label: 'Ünvan', value: subscriber.address },
                      { label: 'Tarif', value: subscriber.tariff },
                      { label: 'Cari borc', value: formatManat(subscriber.debt), negative: subscriber.debt > 0 },
                    ]}
                  />
                  {subscriber.debt === 0 && (
                    <Alert tone="positive" title="Borcunuz yoxdur">
                      İstəsəniz, növbəti ay üçün qabaqcadan ödəyə bilərsiniz.
                    </Alert>
                  )}
                  <form
                    className={s.field}
                    onSubmit={(e) => {
                      e.preventDefault()
                      if (validAmount) setStep('kart')
                    }}
                  >
                    <TextField
                      label="Məbləğ (₼)"
                      placeholder="0.00"
                      inputMode="decimal"
                      autoComplete="off"
                      value={amountText}
                      error={amount > MAX_AMOUNT ? `Ən çoxu ${formatManat(MAX_AMOUNT)} ödəmək olar.` : undefined}
                      onChange={(value) => /^\d{0,5}([.,]\d{0,2})?$/.test(value) && setAmountText(value)}
                    />
                    <p className={s.hint}>
                      Min. {formatManat(MIN_AMOUNT)}, maks. {formatManat(MAX_AMOUNT)}
                    </p>
                    <div role="group" aria-label="Sürətli məbləğ" className={s.quick}>
                      {subscriber.debt > 0 && (
                        <Chip type="red" selected={amount === subscriber.debt} onClick={() => setAmountText(subscriber.debt.toFixed(2))}>
                          {`${formatManat(subscriber.debt)} · borc`}
                        </Chip>
                      )}
                      {quickAmounts.map((value) => (
                        <Chip key={value} onClick={() => setAmountText(Math.min(amount + value, MAX_AMOUNT).toFixed(2))}>
                          {`+ ${value} ₼`}
                        </Chip>
                      ))}
                    </div>
                    <Button type="submit" size="large" disabled={!validAmount}>
                      Davam et
                    </Button>
                  </form>
                </section>
              )}

              {step === 'kart' && (
                <section ref={section} tabIndex={-1} aria-labelledby="odenis-usulu" className={s.formCard}>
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
                  {chosen ? (
                    <div className={s.field}>
                      {beforePaying}
                      <Button size="large" onClick={() => pay(chosen)}>
                        {payLabel}
                      </Button>
                      <SecureNote>Ödəniş 3D Secure ilə qorunur</SecureNote>
                    </div>
                  ) : (
                    <NewCardForm
                      submitLabel={payLabel}
                      onAdd={(card) => {
                        addCard(card)
                        pay(card)
                      }}
                    >
                      {beforePaying}
                    </NewCardForm>
                  )}
                </section>
              )}
            </>
          )}
        </div>

        <GovAiPanel context={helpFor(situation)} knows={answers} />
      </div>
    </>
  )
}

/** A finished step: what was given, and the way back to it. */
function DoneStep({ label, value, onEdit }: { label: string; value: string; onEdit: () => void }) {
  return (
    <li className={s.doneStep}>
      <MaskIcon src={circleCheck} size={20} className={s.doneMark} />
      <span className={s.methodText}>
        <span className={s.methodNote}>{label}</span>
        <span className={s.doneValue}>{value}</span>
      </span>
      <Button variant="secondary" size="small" onClick={onEdit}>
        Dəyiş<span className="visually-hidden">: {label}</span>
      </Button>
    </li>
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

function Facts({ facts, className }: { facts: [string, string][]; className?: string }) {
  return (
    <dl className={cx(s.facts, className)}>
      {facts.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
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

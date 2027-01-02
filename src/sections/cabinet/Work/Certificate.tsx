import { useEffect, useRef, useState, type ReactNode } from 'react'
import check36 from '../../../assets/cabinet/icons/check-36.svg'
import iconDownload from '../../../assets/cabinet/icons/download-20.svg'
import { Alert } from '../../../components/Alert/Alert'
import { Button } from '../../../components/Button/Button'
import { Chip } from '../../../components/Chip/Chip'
import { GovAiPanel } from '../../../components/GovAi/GovAiPanel'
import { ListFields } from '../../../components/ListItem/ListItem'
import { SearchSelect } from '../../../components/SearchSelect/SearchSelect'
import { Stepper } from '../../../components/Stepper/Stepper'
import { TextField } from '../../../components/TextField/TextField'
import { workHref } from '../../../data/cabinetHome'
import { embassies, formatPhone, jobs, purposes, purposeText, readPhone, readyCertificate, servicesHref, startJob, validEmail, type Purpose } from '../../../data/work'
import { cx } from '../../../lib/cx'
import { PageHead, PageTitle } from '../PageParts/PageParts'
import { DoneStep, Facts } from '../Payments/FlowParts'
import p from '../Payments/Payments.module.css'
import { RatingDialog } from './Rating'
import { answers, helpFor, steps, type Situation } from './certificateHelp'

const order = ['terkib', 'teyinat', 'elaqe', 'tesdiq'] as const
type Step = (typeof order)[number]

/** This long without a step forward — GovAI offers help with the open question. */
const STUCK_AFTER = 20_000

const links = [
  { label: 'Məlumatlar və xidmətlər', href: servicesHref },
  { label: 'Məşğulluq', href: workHref },
]

/**
 * İş yerinə dair arayış (Figma Məşğulluq 1:5), built like paying a provider: one step at a time in the main column, a finished one
 * folds into a row with "Dəyiş", and GovAI stands on the right in place of the summary.
 */
export function CertificateView() {
  const [step, setStep] = useState<Step>('terkib')
  const [jobId, setJobId] = useState(startJob)
  const [withSalary, setWithSalary] = useState<boolean>()
  const [purpose, setPurpose] = useState<Purpose>()
  const [addressed, setAddressed] = useState<boolean>()
  const [recipient, setRecipient] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [wrongPhone, setWrongPhone] = useState(false)
  const [wrongEmail, setWrongEmail] = useState(false)
  const [stuck, setStuck] = useState(false)
  const [done, setDone] = useState(false)

  const job = jobs.find(({ id }) => id === jobId)!
  const field = (label: string) => job.details.find((item) => item.label === label)?.value
  const employer = field('İşəgötürənin tam adı') ?? job.employer
  // The amount never breaks over two lines
  const salary = field('Aylıq əməkhaqqı')?.replace(/ /g, '\u00a0')
  const visa = purpose === 'viza'
  const purposeReady = purpose !== undefined && (addressed === false || (addressed === true && recipient.trim() !== ''))

  // Any change starts the wait again: only someone who has stopped is stuck
  useEffect(() => {
    setStuck(false)
    if (done || step === 'tesdiq') return
    const timer = window.setTimeout(() => setStuck(true), STUCK_AFTER)
    return () => window.clearTimeout(timer)
  }, [done, step, jobId, withSalary, purpose, addressed, recipient, phone, email])

  // The button that was pressed is gone: focus goes to the new step
  const section = useRef<HTMLElement>(null)
  const shown = useRef(step)
  useEffect(() => {
    if (shown.current === step) return
    shown.current = step
    section.current?.focus()
  }, [step])

  const choosePurpose = (next: Purpose) => {
    // An embassy is a place for a visa only
    if ((next === 'viza') !== visa) setRecipient('')
    setPurpose(next)
  }

  const sendContacts = (mail: string) => {
    const badPhone = readPhone(phone).off !== 0
    const badEmail = mail.trim() !== '' && !validEmail(mail.trim())
    setWrongPhone(badPhone)
    setWrongEmail(badEmail)
    if (!badPhone && !badEmail) setStep('tesdiq')
  }

  const situation: Situation = done
    ? { step: 'hazir' }
    : step === 'terkib'
      ? { step, withSalary, salary, stuck }
      : step === 'teyinat'
        ? { step, purpose, addressed, recipient, stuck, onGeneral: () => setAddressed(false) }
        : step === 'elaqe'
          ? {
              step,
              phone,
              wrongPhone,
              wrongEmail,
              stuck,
              onNoEmail: () => {
                setEmail('')
                sendContacts('')
              },
            }
          : { step }

  const at = order.indexOf(step)
  const phoneText = formatPhone(readPhone(phone).digits)
  const phoneOff = readPhone(phone).off
  const facts: [string, string][] = [
    ['İş yeri', employer],
    ['Əməkhaqqı məlumatı', withSalary ? ['Göstərilsin', salary].filter(Boolean).join(' · ') : 'Göstərilməsin'],
    ['Arayışın təyinatı', purpose ? purposeText(purpose) : ''],
    ['Təqdimat forması', addressed ? 'Ünvanlı' : 'Ümumi'],
    ...(addressed ? [[visa ? 'Səfirlik və ya konsulluq' : 'Qurum', recipient.trim()] as [string, string]] : []),
    ['Əlaqə nömrəsi', phoneText],
    ...(email.trim() ? [['E-poçt', email.trim()] as [string, string]] : []),
  ]

  return (
    <>
      <PageHead links={links} title="İş yerinə dair arayış" aside={<Stepper steps={steps} current={done ? steps.length + 1 : at + 1} doneLabel="Arayış hazırdır" />} />

      <div className={p.columns}>
        <div className={cx(p.mainColumn, p.stack)}>
          {done ? (
            <Ready facts={facts} />
          ) : (
            <>
              {at > 0 && (
                <ul aria-label="Tamamlanan addımlar" className={p.doneSteps}>
                  <DoneStep label="Tərkib" value={`${job.employer} · əməkhaqqı ${withSalary ? 'göstərilsin' : 'göstərilməsin'}`} onEdit={() => setStep('terkib')} />
                  {at > 1 && purpose && <DoneStep label="Təyinat" value={`${purposeText(purpose)} · ${addressed ? recipient.trim() : 'ümumi'}`} onEdit={() => setStep('teyinat')} />}
                  {at > 2 && <DoneStep label="Əlaqə" value={[phoneText, email.trim()].filter(Boolean).join(' · ')} onEdit={() => setStep('elaqe')} />}
                </ul>
              )}

              {step === 'terkib' && (
                <section ref={section} tabIndex={-1} aria-labelledby="arayis-terkibi" className={p.formCard}>
                  <PageTitle id="arayis-terkibi" small>Arayışın tərkibi</PageTitle>
                  <Alert title="Hazır arayışınız var">
                    {readyCertificate.until} tarixinədək etibarlıdır.{' '}
                    <a href={readyCertificate.href} className={p.inlineLink}>
                      Arayışa bax
                    </a>
                  </Alert>
                  <form
                    className={p.formSteps}
                    onSubmit={(e) => {
                      e.preventDefault()
                      if (withSalary !== undefined) setStep('teyinat')
                    }}
                  >
                    {jobs.length > 1 && (
                      <Choice id="arayis-is-yeri" label="İş yeri">
                        {jobs.map((item) => (
                          <Chip key={item.id} selected={item.id === jobId} onClick={() => setJobId(item.id)}>
                            {item.employer}
                          </Chip>
                        ))}
                      </Choice>
                    )}
                    <ListFields
                      compact
                      className={p.found}
                      fields={[
                        { label: 'İş yeri', value: job.employer },
                        { label: 'Vəzifə', value: job.position },
                        { label: 'İş stajı', value: job.experience },
                        ...(salary ? [{ label: 'Aylıq əməkhaqqı', value: salary }] : []),
                      ]}
                    />
                    <Choice id="arayis-emekhaqqi" label="Əməkhaqqı arayışda">
                      <Chip selected={withSalary === true} onClick={() => setWithSalary(true)}>
                        Göstərilsin
                      </Chip>
                      <Chip selected={withSalary === false} onClick={() => setWithSalary(false)}>
                        Göstərilməsin
                      </Chip>
                    </Choice>
                    <Button type="submit" size="large" disabled={withSalary === undefined}>
                      Davam et
                    </Button>
                  </form>
                </section>
              )}

              {step === 'teyinat' && (
                <section ref={section} tabIndex={-1} aria-labelledby="arayis-teyinati" className={p.formCard}>
                  <PageTitle id="arayis-teyinati" small>Təyinat və təqdimat</PageTitle>
                  <form
                    className={p.formSteps}
                    onSubmit={(e) => {
                      e.preventDefault()
                      if (purposeReady) setStep('elaqe')
                    }}
                  >
                    <Choice id="arayis-ne-ucun" label="Arayışın təyinatı">
                      {purposes.map((item) => (
                        <Chip key={item.id} selected={item.id === purpose} onClick={() => choosePurpose(item.id)}>
                          {item.label}
                        </Chip>
                      ))}
                    </Choice>
                    <Choice id="arayis-forma" label="Təqdimat forması" note="Ünvanlı arayışda onu verəcəyiniz yer göstərilir.">
                      <Chip selected={addressed === false} onClick={() => setAddressed(false)}>
                        Ümumi
                      </Chip>
                      <Chip selected={addressed === true} onClick={() => setAddressed(true)}>
                        Ünvanlı
                      </Chip>
                    </Choice>
                    {addressed && visa && (
                      <SearchSelect
                        label="Səfirlik və ya konsulluq"
                        placeholder="Ölkənin adını yazın"
                        options={embassies}
                        value={recipient}
                        onChange={setRecipient}
                        emptyNote="Adı yoxlayın və ya təqdimat formasında “Ümumi” seçin."
                      />
                    )}
                    {addressed && purpose && !visa && <TextField label="Qurumun adı" placeholder="Arayışı verəcəyiniz yer" autoComplete="off" maxLength={80} value={recipient} onChange={setRecipient} />}
                    <Button type="submit" size="large" disabled={!purposeReady}>
                      Davam et
                    </Button>
                  </form>
                </section>
              )}

              {step === 'elaqe' && (
                <section ref={section} tabIndex={-1} aria-labelledby="arayis-elaqe" className={p.formCard}>
                  <PageTitle id="arayis-elaqe" small>Əlaqə məlumatları</PageTitle>
                  <form
                    noValidate
                    className={p.field}
                    onSubmit={(e) => {
                      e.preventDefault()
                      if (phone.trim()) sendContacts(email)
                    }}
                  >
                    <TextField
                      label="Əlaqə nömrəsi"
                      placeholder="050 123 45 67"
                      type="tel"
                      inputMode="tel"
                      autoComplete="tel"
                      value={phone}
                      error={wrongPhone ? `Nömrədə ${Math.abs(phoneOff)} rəqəm ${phoneOff < 0 ? 'çatmır' : 'artıqdır'}.` : undefined}
                      onChange={(value) => {
                        setPhone(value.replace(/[^\d+() -]/g, '').slice(0, 24))
                        setWrongPhone(false)
                      }}
                    />
                    <TextField
                      label="E-poçt (istəyə bağlı)"
                      placeholder="ad@example.com"
                      type="email"
                      inputMode="email"
                      autoComplete="email"
                      value={email}
                      error={wrongEmail ? 'E-poçt ünvanını yoxlayın və ya boş qoyun.' : undefined}
                      onChange={(value) => {
                        setEmail(value)
                        setWrongEmail(false)
                      }}
                    />
                    <Button type="submit" size="large" disabled={!phone.trim()}>
                      Davam et
                    </Button>
                  </form>
                </section>
              )}

              {step === 'tesdiq' && (
                <section ref={section} tabIndex={-1} aria-labelledby="arayis-tesdiq" className={p.formCard}>
                  <PageTitle id="arayis-tesdiq" small>Məlumatlarınızı yoxlayın</PageTitle>
                  <div className={p.field}>
                    <div className={p.toPay}>
                      <Facts facts={facts} />
                    </div>
                    <Button size="large" onClick={() => setDone(true)}>
                      Təsdiq et
                    </Button>
                  </div>
                </section>
              )}
            </>
          )}
        </div>

        <GovAiPanel context={helpFor(situation)} knows={answers} />
      </div>

      {done && <RatingDialog />}
    </>
  )
}

/** A question answered with chips. */
function Choice({ id, label, note, children }: { id: string; label: string; note?: string; children: ReactNode }) {
  return (
    <div role="group" aria-labelledby={id} className={p.choice}>
      <p id={id} className={p.choiceLabel}>
        {label}
      </p>
      <div className={p.quick}>{children}</div>
      {note && <p className={p.hint}>{note}</p>}
    </div>
  )
}

function Ready({ facts }: { facts: [string, string][] }) {
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    window.scrollTo(0, 0)
    heading.current?.focus({ preventScroll: true })
  }, [])
  return (
    <section aria-labelledby="arayis-hazirdir" className={p.success}>
      <span className={p.successMark}>
        <img src={check36} alt="" width={36} height={36} />
      </span>
      <div className={p.successText}>
        <h2 ref={heading} id="arayis-hazirdir" tabIndex={-1} className={p.successTitle}>
          Arayışınız hazırdır
        </h2>
      </div>
      <Facts className={p.successFacts} facts={facts} />
      <div className={p.successActions}>
        <Button variant="secondary" size="large" href={workHref}>
          Məşğulluğa qayıt
        </Button>
        {/* The print view keeps only this card: "PDF kimi saxla" makes the file */}
        <Button size="large" iconLeft={iconDownload} onClick={() => window.print()}>
          Arayışı yüklə
        </Button>
      </div>
    </section>
  )
}

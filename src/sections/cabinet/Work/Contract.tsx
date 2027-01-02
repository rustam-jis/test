import { useEffect, useRef, useState } from 'react'
import iconSupport from '../../../assets/cabinet/icons/message-circle-question-20.svg'
import iconEye from '../../../assets/cabinet/icons/eye-20.svg'
import iconEyeOff from '../../../assets/cabinet/icons/eye-off-20.svg'
import iconQr from '../../../assets/cabinet/icons/scan-qr-code-20.svg'
import iconShare from '../../../assets/cabinet/icons/share-20.svg'
import { Button } from '../../../components/Button/Button'
import { GovAiPanel, type Faq, type PanelContext } from '../../../components/GovAi/GovAiPanel'
import { IllustrationBadge } from '../../../components/IllustrationBadge/IllustrationBadge'
import { ListFields } from '../../../components/ListItem/ListItem'
import { Lozenge } from '../../../components/Lozenge/Lozenge'
import { MaskIcon } from '../../../components/MaskIcon/MaskIcon'
import { cabinetUser } from '../../../data/cabinet'
import { workHref } from '../../../data/cabinetHome'
import { catalogEntry } from '../../../data/categoryHub'
import type { CitizenDocument } from '../../../data/documents'
import { certificateHref, contractFacts, contractsHref, servicesHref } from '../../../data/work'
import { signContract, useContractState } from '../../../lib/contracts'
import { PageHead } from '../PageParts/PageParts'
import p from '../Payments/Payments.module.css'
import { contractLozenge } from './Work'
import s from './Work.module.css'

const { layers, tint } = catalogEntry('Məşğulluq')

const links = [
  { label: 'Məlumatlar və xidmətlər', href: servicesHref },
  { label: 'Məşğulluq', href: workHref },
]

const faq = {
  check: { question: 'Nəyi yoxlamalıyam?', answer: 'Vəzifəni, əmək haqqını və müqavilənin tarixlərini. Əmək haqqını görmək üçün göz işarəsini basın.', stems: ['yoxla', 'nəyə bax'] },
  wrong: { question: 'Məlumatda səhv var', answer: 'Müqaviləni imzalamayın və işəgötürəninizə yazın: müqaviləni o hazırlayıb.', stems: ['səhv', 'yanlış', 'düzəl'] },
  share: { question: 'Müqaviləni necə paylaşım?', answer: 'Kartın altındakı “Paylaş” və ya “QR paylaş” düyməsini basın.', stems: ['paylaş', 'göndər', 'qr'] },
} satisfies Record<string, Faq>
const answers = Object.values(faq)

const nextSteps = [
  { label: 'İş yerinə dair arayış al', href: certificateHref },
  { label: 'Əmək müqavilələrim', href: contractsHref },
]

function helpFor(state: CitizenDocument['state'], ends: string | undefined, justSigned: boolean): PanelContext {
  if (state === 'pending') return { id: 'imza', title: 'Müqavilə imzanızı gözləyir', note: 'Məlumatları yoxlayın, sonra imzalayın.', faq: [faq.check, faq.wrong] }
  if (state === 'expired') return { id: 'bitib', title: 'Müqavilənin müddəti bitib', note: `Bitmə tarixi: ${ends}.`, links: nextSteps }
  return { id: justSigned ? 'imzalandi' : 'quvvede', title: justSigned ? 'Müqaviləni imzaladınız' : 'Müqavilə qüvvədədir', note: `Bitmə tarixi: ${ends}.`, faq: [faq.share], links: nextSteps }
}

/** Əmək müqaviləsi (Figma Məşğulluq 6014:6493 "imza gözlənir", 6014:6456 "qüvvədədir"), with GovAI on the right. */
export function ContractView({ contract }: { contract: CitizenDocument }) {
  const { state, status } = useContractState(contract)
  const [justSigned, setJustSigned] = useState(false)
  // A contract to be signed opens with the amount hidden, as drawn
  const [salaryShown, setSalaryShown] = useState(state !== 'pending')
  const { employer, number, salary } = contractFacts(contract)
  const [starts = '', ends = ''] = contract.period ?? []

  // The button that was pressed is gone
  const heading = useRef<HTMLHeadingElement>(null)
  useEffect(() => {
    if (justSigned) heading.current?.focus({ preventScroll: true })
  }, [justSigned])

  return (
    <>
      <PageHead links={links} title="Əmək müqaviləsi" />
      <div className={p.columns}>
        <article aria-labelledby="muqavile-vezife" className={`${s.job} ${p.mainColumn}`}>
          <div className={s.jobInfo}>
            <IllustrationBadge layers={layers} background={tint} className={s.art} />
            <div className={s.jobMain}>
              <div className={s.jobText}>
                <h2 ref={heading} id="muqavile-vezife" tabIndex={-1} className={s.jobTitle}>
                  {contract.title}
                </h2>
                <p className={s.jobMeta}>{employer}</p>
              </div>
              <Lozenge type={contractLozenge[state]}>{status}</Lozenge>
            </div>
          </div>
          <div className={s.jobFields}>
            <ListFields
              fields={[
                { label: 'İşçinin tam adı', value: cabinetUser.fullName },
                { label: 'FİN', value: cabinetUser.fin },
                { label: 'İşəgötürənin adı', value: employer, wide: true },
                { label: 'İşçinin vəzifəsi', value: contract.title, wide: true },
                { label: 'İş yerinin tipi', value: 'Əsas', wide: !salary },
                ...(salary
                  ? [
                      {
                        label: 'Aylıq əmək haqqının məbləği',
                        value: salaryShown ? salary : '•••••• ₼',
                        action: (
                          <button type="button" className={s.eye} aria-label={salaryShown ? 'Əmək haqqını gizlət' : 'Əmək haqqını göstər'} onClick={() => setSalaryShown(!salaryShown)}>
                            <MaskIcon src={salaryShown ? iconEyeOff : iconEye} size={20} />
                          </button>
                        ),
                      },
                    ]
                  : []),
                { label: 'Müqavilənin başlanma tarixi', value: starts },
                { label: 'Müqavilənin bitmə tarixi', value: ends },
                { label: 'Müqavilə nömrəsi', value: number },
              ]}
            />
          </div>
          <div className={s.jobActions}>
            {state === 'pending' && (
              <Button
                onClick={() => {
                  signContract(contract.id)
                  setJustSigned(true)
                }}
              >
                İmzala
              </Button>
            )}
            <div className={s.sideActions}>
              {state !== 'pending' && (
                <>
                  <Button href="#" variant="secondary" iconLeft={iconShare}>
                    Paylaş
                  </Button>
                  <Button href="#" variant="secondary" iconLeft={iconQr}>
                    QR paylaş
                  </Button>
                </>
              )}
              <Button href="#" variant="secondary" iconLeft={iconSupport}>
                Dəstək
              </Button>
            </div>
          </div>
        </article>
        <GovAiPanel context={helpFor(state, ends, justSigned)} knows={answers} />
      </div>
    </>
  )
}

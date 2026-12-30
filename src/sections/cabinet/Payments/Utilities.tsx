import lightbulb from '../../../assets/cabinet/icons/lightbulb-28.svg'
import { Button } from '../../../components/Button/Button'
import { GovAiPanel } from '../../../components/GovAi/GovAiPanel'
import { ListItem, ListItems } from '../../../components/ListItem/ListItem'
import { Lozenge } from '../../../components/Lozenge/Lozenge'
import { MaskIcon } from '../../../components/MaskIcon/MaskIcon'
import { formatManat } from '../../../data/cabinet'
import { templateHref, utilities, utilitiesHref, type Template } from '../../../data/cabinetPayments'
import { cx } from '../../../lib/cx'
import { usePayments } from '../../../lib/payments'
import { PageHead, PageTitle } from '../PageParts/PageParts'
import { PayeeMark, paymentsCrumb } from './PaidHistory'
import { utilitiesAnswers, utilitiesHelp } from './paymentHelp'
import s from './Payments.module.css'

/** Ödənişlər › Kommunal (Figma 688:38172): the providers, each with its saved subscriber codes under it; GovAI beside them. */
export function UtilitiesView() {
  const templates = usePayments().templates.filter((item) => item.utility)
  return (
    <>
      <PageHead
        links={[paymentsCrumb]}
        title="Kommunal"
        subtitle="Qaz, işıq, su və istilik xidmətlərini abonent kodu ilə ödəyin."
        mark={
          <span className={s.headIcon}>
            <MaskIcon src={lightbulb} size={28} />
          </span>
        }
      />
      <div className={s.columns}>
        <section aria-labelledby="techizatcilar" className={cx(s.mainColumn, s.sideCard)}>
          <div className={s.listTitle}>
            <PageTitle id="techizatcilar" small>Təchizatçılar</PageTitle>
          </div>
          <div className={s.fullRows}>
            <ListItems>
              {utilities.map((item) => {
                const saved = templates.filter(({ utility }) => utility === item.id)
                return (
                  <ListItem
                    key={item.id}
                    href={`${utilitiesHref}/${item.id}`}
                    icon={item.icon}
                    leading={<PayeeMark payee={item} />}
                    title={item.name}
                    subtitle={item.kind}
                    details={
                      saved.length > 0 && (
                        <ul aria-label={`${item.name}: şablonlarım`} className={s.savedCodes}>
                          {saved.map((template) => (
                            <SavedCode key={template.id} template={template} />
                          ))}
                        </ul>
                      )
                    }
                  />
                )
              })}
            </ListItems>
          </div>
        </section>

        <GovAiPanel context={utilitiesHelp(templates)} knows={utilitiesAnswers} />
      </div>
    </>
  )
}

/** A saved code under its provider: whose it is, its debt, and the way to pay it. */
function SavedCode({ template }: { template: Template }) {
  const { name, number, debt } = template
  return (
    <li className={s.savedCode}>
      <span className={s.methodText}>
        <span className={s.doneValue}>Ev</span>
        <span className={s.methodNote}>{number}</span>
      </span>
      {!debt && <Lozenge type="positive">Borc yoxdur</Lozenge>}
      <Button href={templateHref(template)} size="small" variant={debt ? 'primary' : 'secondary'} aria-label={debt ? `${name}: ödə, ${formatManat(debt)}` : `${name}: ödə`}>
        {debt ? `Ödə · ${formatManat(debt)}` : 'Ödə'}
      </Button>
    </li>
  )
}

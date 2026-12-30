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

/** Ödənişlər › Kommunal (Figma 688:38172): the providers, the saved subscriber codes in a card under them; GovAI beside both. */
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
        <div className={cx(s.mainColumn, s.stack)}>
          <section aria-labelledby="techizatcilar" className={s.sideCard}>
            <div className={s.listTitle}>
              <PageTitle id="techizatcilar" small>Təchizatçılar</PageTitle>
            </div>
            <div className={s.fullRows}>
              <ListItems>
                {utilities.map((item) => (
                  <ListItem
                    key={item.id}
                    href={`${utilitiesHref}/${item.id}`}
                    icon={item.icon}
                    leading={<PayeeMark payee={item} />}
                    title={item.name}
                    subtitle={item.kind}
                    status={templates.some(({ utility }) => utility === item.id) && <Lozenge type="positive">Şablon var</Lozenge>}
                  />
                ))}
              </ListItems>
            </div>
          </section>

          {templates.length > 0 && (
            <section aria-labelledby="kommunal-sablonlar" className={s.sideCard}>
              <div className={s.listTitle}>
                <PageTitle id="kommunal-sablonlar" small>Şablonlarım</PageTitle>
              </div>
              <div className={s.fullRows}>
                <ListItems>
                  {templates.map((item) => (
                    <ListItem key={item.id} leading={<PayeeMark payee={item} />} title={item.name} subtitle={item.number} chevron={false} status={<TemplateStatus template={item} />} />
                  ))}
                </ListItems>
              </div>
            </section>
          )}
        </div>

        <GovAiPanel context={utilitiesHelp(templates)} knows={utilitiesAnswers} />
      </div>
    </>
  )
}

/** What is owed on a template and the way to pay it, also ahead. */
function TemplateStatus({ template }: { template: Template }) {
  const { name, debt } = template
  return (
    <span className={s.templateStatus}>
      {!debt && <Lozenge type="positive">Borc yoxdur</Lozenge>}
      <Button href={templateHref(template)} size="small" variant={debt ? 'primary' : 'secondary'} aria-label={debt ? `${name}: ödə, ${formatManat(debt)}` : `${name}: ödə`}>
        {debt ? `Ödə · ${formatManat(debt)}` : 'Ödə'}
      </Button>
    </span>
  )
}

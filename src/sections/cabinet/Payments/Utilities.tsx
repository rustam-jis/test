import headset from '../../../assets/cabinet/icons/headset-24.svg'
import lightbulb from '../../../assets/cabinet/icons/lightbulb-28.svg'
import { AskRow, AskRows } from '../../../components/AskRow/AskRow'
import { Button } from '../../../components/Button/Button'
import { GovAiAssistant } from '../../../components/GovAi/GovAiAssistant'
import { ListItem, ListItems } from '../../../components/ListItem/ListItem'
import { Lozenge } from '../../../components/Lozenge/Lozenge'
import { MaskIcon } from '../../../components/MaskIcon/MaskIcon'
import { formatManat } from '../../../data/cabinet'
import { supportHref, templateHref, utilities, utilitiesHref } from '../../../data/cabinetPayments'
import { askHref } from '../../../data/govAi'
import { cx } from '../../../lib/cx'
import { usePayments } from '../../../lib/payments'
import { PageHead, PageTitle } from '../PageParts/PageParts'
import { PayeeMark, paymentsCrumb } from './PaidHistory'
import { ReceiptHint } from './ReceiptHint'
import s from './Payments.module.css'

/** Ödənişlər › Kommunal (Figma 688:38172): the providers; saved subscriber codes and help beside them. */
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

        <div className={s.sideColumn}>
          <section aria-labelledby="kommunal-sablonlar" className={s.sideCard}>
            <div className={s.listTitle}>
              <PageTitle id="kommunal-sablonlar" small>Şablonlarım</PageTitle>
            </div>
            <div className={cx(s.fullRows, s.plainRows)}>
              <ListItems>
                {templates.map((item) => (
                  <ListItem
                    key={item.id}
                    leading={<PayeeMark payee={item} />}
                    title={item.name}
                    subtitle={item.number}
                    chevron={false}
                    status={
                      item.debt ? (
                        <Button href={templateHref(item)} size="small" aria-label={`${item.name}: ödə, ${formatManat(item.debt)}`}>
                          Ödə · {formatManat(item.debt)}
                        </Button>
                      ) : (
                        <Lozenge type="positive">Borc yoxdur</Lozenge>
                      )
                    }
                  />
                ))}
              </ListItems>
            </div>
          </section>
          <section aria-labelledby="abonent-kodu-komek" className={s.help}>
            <div className={s.helpText}>
              <h2 id="abonent-kodu-komek" className={s.helpTitle}>
                Abonent kodunu tapa bilmirsiniz?
              </h2>
              <p className={s.helpNote}>Abonent kodu kommunal qəbzin yuxarı hissəsində qeyd olunur.</p>
            </div>
            <ReceiptHint />
            <AskRows>
              <AskRow href={askHref('abonent-kodu')} title="GovAI-dan soruşun" note="Kodu birlikdə tapaq" />
              <AskRow href={supportHref} icon={headset} title="Dəstək mərkəzi" note="Kodu birlikdə tapaq" />
            </AskRows>
          </section>
        </div>
      </div>
      <GovAiAssistant section="kommunal" />
    </>
  )
}

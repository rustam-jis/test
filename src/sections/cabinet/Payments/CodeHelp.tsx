import headset from '../../../assets/cabinet/icons/headset-24.svg'
import { AskRow, AskRows } from '../../../components/AskRow/AskRow'
import { supportHref } from '../../../data/cabinetPayments'
import { askHref } from '../../../data/govAi'
import { ReceiptHint } from './ReceiptHint'
import s from './Payments.module.css'

/** Figma `card / help`: where the subscriber code is on the bill, and whom to ask. */
export function CodeHelp() {
  return (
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
  )
}

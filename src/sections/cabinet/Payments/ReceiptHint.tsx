import barcode from '../../../assets/cabinet/receipt/barcode.svg'
import dashes from '../../../assets/cabinet/receipt/dashes.svg'
import paper from '../../../assets/cabinet/receipt/paper.svg'
import tipArrow from '../../../assets/cabinet/receipt/tip-arrow.svg'
import { cx } from '../../../lib/cx'
import s from './ReceiptHint.module.css'

const rows: { top: number; label: string; value: string }[] = [
  { top: 112, label: 'Abonent', value: 'Məmmədov Namiq' },
  { top: 132, label: 'Ünvan', value: 'Bakı ş., Nəsimi r.' },
  { top: 166, label: 'Əvvəlki göstərici', value: '1 240' },
  { top: 186, label: 'Cari göstərici', value: '1 325' },
  { top: 206, label: 'Sərfiyyat', value: '85 m³' },
]

const Dashes = ({ top }: { top: number }) => <img src={dashes} width={188} height={1} alt="" className={s.dashes} style={{ top }} />

/**
 * Figma `card / help` · qəbz animasiyası: a sample bill zooms in on the subscriber code, a 6s loop.
 * A picture only: the text above it says the same. With reduced motion it stands still on the marked code.
 */
export function ReceiptHint() {
  return (
    <div className={s.frame} aria-hidden="true">
      <div className={s.receipt}>
        <img src={paper} width={260} height={340} alt="" className={s.paper} />
        <span className={s.name}>Kommunal qəbz</span>
        <span className={s.month}>Dekabr 2026</span>
        <Dashes top={41} />
        <span className={cx(s.mark, s.wave)} />
        <span className={cx(s.mark, s.highlight)} />
        <span className={s.codeLabel}>Abonent kodu</span>
        <span className={s.code}>1234567890</span>
        <div className={s.rest}>
          {rows.map(({ top, label, value }) => (
            <div key={label} className={s.row} style={{ top }}>
              <span>{label}</span>
              <span className={s.value}>{value}</span>
            </div>
          ))}
          <Dashes top={153} />
          <Dashes top={227} />
          <span className={s.totalLabel}>Ödəniləcək məbləğ</span>
          <span className={s.total}>34.00 ₼</span>
          <img src={barcode} alt="" className={s.barcode} />
        </div>
        <div className={s.tip}>
          <img src={tipArrow} width={12} height={7} alt="" className={s.tipArrow} />
          <span className={s.pill}>Kodunuz buradadır</span>
        </div>
      </div>
    </div>
  )
}

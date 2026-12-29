import s from './BankCardMark.module.css'

/** Kit `.list_item_leading` type=id-card: a 48×36 bank card in the bank's colour (or gradient), with a chip and four digit groups. */
export function BankCardMark({ color }: { color: string }) {
  return (
    <span aria-hidden="true" className={s.card} style={{ background: color }}>
      <span className={s.chip} />
      <span className={s.digits}>
        <span />
        <span />
        <span />
        <span />
      </span>
    </span>
  )
}

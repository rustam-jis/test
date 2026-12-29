import { useState } from 'react'
import copyIcon from '../../../assets/cabinet/icons/copy-24.svg'
import bookLock from '../../../assets/cabinet/icons/book-lock.svg'
import check from '../../../assets/cabinet/icons/circle-check-20.svg'
import chevronRight from '../../../assets/icons/chevron-right.svg'
import thumbsDown from '../../../assets/icons/thumbs-down.svg'
import thumbsUp from '../../../assets/icons/thumbs-up.svg'
import { Button } from '../../../components/Button/Button'
import { Dropdown } from '../../../components/Dropdown/Dropdown'
import { Lozenge } from '../../../components/Lozenge/Lozenge'
import { MaskIcon } from '../../../components/MaskIcon/MaskIcon'
import { chatIcons, requests, type Block } from '../../../data/govAi'
import { cx } from '../../../lib/cx'
import { ReceiptHint } from '../Payments/ReceiptHint'
import s from './GovAi.module.css'

type Of<T extends Block['type']> = Extract<Block, { type: T }>

export type BlockActions = {
  ask: (question: string) => void
  dismiss: () => void
  edit: (values: Record<string, string>) => void
  confirm: () => void
  /** GovAI is answering. */
  busy: boolean
}

export function BlockView({ block, actions }: { block: Block; actions: BlockActions }) {
  switch (block.type) {
    case 'text':
      return <p className={s.answerText}>{block.text}</p>
    case 'steps':
      return (
        <ol className={s.steps}>
          {block.items.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ol>
      )
    case 'bill':
      return (
        <div className={s.bill}>
          <ReceiptHint />
        </div>
      )
    case 'link':
      return (
        <a href={block.href} className={cx(s.card, s.row, s.rowLink)}>
          <span className={s.rowIcon}>
            <MaskIcon src={chatIcons[block.icon]} size={20} />
          </span>
          <span className={s.rowText}>
            <span className={s.rowTitle}>{block.title}</span>
            <span className={s.rowNote}>{block.note}</span>
          </span>
          <MaskIcon src={chevronRight} size={20} className={s.rowChevron} />
        </a>
      )
    case 'offer':
      return <Offer offer={block} actions={actions} />
    case 'sources':
      return (
        <div className={s.sources}>
          <span className={s.sourcesLabel}>Mənbələr:</span>
          {block.items.map((item) => (
            <a key={item} href="#" className={s.source}>
              {item}
            </a>
          ))}
        </div>
      )
    case 'request':
      return <RequestCard request={block} actions={actions} />
    case 'result':
      return (
        <div className={cx(s.card, s.row)}>
          <span className={cx(s.rowIcon, s.green)}>
            <MaskIcon src={chatIcons.file} size={20} />
          </span>
          <span className={s.rowText}>
            <span className={s.rowTitle}>{block.title}</span>
            <span className={s.rowNote}>{block.note}</span>
          </span>
          <Lozenge type={block.status.type}>{block.status.label}</Lozenge>
          <Button href={block.action.href} variant="secondary" className={s.rowAction}>
            {block.action.label}
          </Button>
        </div>
      )
  }
}

/** Kit `GovAI / offer`. */
function Offer({ offer, actions }: { offer: Of<'offer'>; actions: BlockActions }) {
  const { primary, secondary } = offer
  return (
    <div className={cx(s.card, s.offer)}>
      <div className={s.offerText}>
        <p className={s.offerTitle}>{offer.title}</p>
        <p className={s.offerNote}>{offer.note}</p>
      </div>
      <div className={s.buttons}>
        <Button disabled={actions.busy} onClick={() => actions.ask(primary.ask)}>
          {primary.label}
        </Button>
        <Button href={secondary.href} variant="secondary" className={s.plain} onClick={secondary.href ? undefined : actions.dismiss}>
          {secondary.label}
        </Button>
      </div>
    </div>
  )
}

/** What GovAI filled in. Nothing is sent until "Təsdiqlə"; "Düzəliş et" opens the values that can be chosen. */
function RequestCard({ request: { request: id, values, confirmed }, actions }: { request: Of<'request'>; actions: BlockActions }) {
  const [draft, setDraft] = useState<Record<string, string> | null>(null)
  const { title, fields, confirm } = requests[id]
  const editable = fields.some((field) => field.options.length > 1)

  return (
    <section className={cx(s.card, s.request)} aria-label={title}>
      <div className={s.requestHead}>
        <h2 className={s.requestTitle}>{title}</h2>
        <Lozenge type={confirmed ? 'positive' : 'warning'}>{confirmed ? 'Təsdiqlənib' : 'Təsdiq gözləyir'}</Lozenge>
      </div>
      <dl className={s.facts}>
        {fields.map((field) => (
          <div key={field.id} className={s.fact}>
            <dt>{field.label}</dt>
            <dd>
              {draft && field.options.length > 1 ? (
                <Dropdown
                  label={field.label}
                  hideLabel
                  className={s.choice}
                  value={draft[field.id]}
                  options={field.options.map((option) => ({ id: option, label: option }))}
                  onChange={(value) => setDraft({ ...draft, [field.id]: value })}
                />
              ) : (
                values[field.id]
              )}
            </dd>
          </div>
        ))}
      </dl>
      {!confirmed && (
        <>
          <p className={s.safe}>
            <MaskIcon src={bookLock} size={16} />
            Siz təsdiqləməyincə heç nə göndərilmir
          </p>
          <div className={cx(s.buttons, s.requestButtons)}>
            {draft ? (
              <>
                <Button
                  onClick={() => {
                    actions.edit(draft)
                    setDraft(null)
                  }}
                >
                  Yadda saxla
                </Button>
                <Button variant="secondary" onClick={() => setDraft(null)}>
                  Ləğv et
                </Button>
              </>
            ) : (
              <>
                <Button disabled={actions.busy} onClick={actions.confirm}>
                  {confirm}
                </Button>
                {editable && (
                  <Button variant="secondary" disabled={actions.busy} onClick={() => setDraft(values)}>
                    Düzəliş et
                  </Button>
                )}
              </>
            )}
          </div>
        </>
      )}
    </section>
  )
}

/** Thumbs and copy under an answer. */
export function Feedback({ text }: { text: string }) {
  const [rating, setRating] = useState<'up' | 'down' | null>(null)
  const [copied, setCopied] = useState(false)
  const rate = (value: 'up' | 'down') => setRating((current) => (current === value ? null : value))

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      return // clipboard blocked — the text stays selectable
    }
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1600)
  }

  return (
    <div className={s.feedback}>
      <button type="button" aria-label="Faydalı oldu" aria-pressed={rating === 'up'} onClick={() => rate('up')}>
        <MaskIcon src={thumbsUp} size={20} />
      </button>
      <button type="button" aria-label="Faydalı olmadı" aria-pressed={rating === 'down'} onClick={() => rate('down')}>
        <MaskIcon src={thumbsDown} size={20} />
      </button>
      <button type="button" aria-label="Cavabı kopyala" onClick={copy}>
        <MaskIcon src={copied ? check : copyIcon} size={20} />
      </button>
      <span role="status" className="visually-hidden">
        {copied && 'Kopyalandı'}
      </span>
    </div>
  )
}

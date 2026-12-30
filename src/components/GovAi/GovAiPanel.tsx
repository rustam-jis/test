import { useEffect, useId, useRef, useState, type ReactNode } from 'react'
import chevronDown from '../../assets/icons/chevron-down.svg'
import chevronRight from '../../assets/icons/chevron-right.svg'
import minus from '../../assets/icons/minus.svg'
import { askGovAi } from '../../lib/govAi'
import { cx } from '../../lib/cx'
import { Button } from '../Button/Button'
import { MaskIcon } from '../MaskIcon/MaskIcon'
import { GovAiInput } from './GovAiInput'
import { GovAiOrb } from './GovAiOrb'
import s from './GovAiPanel.module.css'

export type Faq = { question: string; answer: string; /** Beginnings of the words by which a typed question is recognised. */ stems: string[] }

/** What the panel says now. A new `id` is a new situation: it replaces the answer to an earlier question. */
export type PanelContext = {
  id: string
  title: ReactNode
  note: string
  visual?: ReactNode
  action?: { label: string; onClick: () => void }
  /** The way through the page; `current` counts from 1. */
  steps?: { items: { title: string; note: string }[]; current: number }
  /** An answer that is needed right now, so it is not folded. */
  tip?: Faq
  faq?: Faq[]
  links?: { label: string; href: string }[]
}

/**
 * GovAI beside a process, in place of a summary: steps, questions and answers, or help with what has just gone wrong — by the situation.
 * Next to the content on wide screens; below 1180 a pill with the same title at the bottom, which opens the panel.
 */
export function GovAiPanel({ context, knows }: { context: PanelContext; /** Everything it can answer here; other questions go to the GovAI chat. */ knows: Faq[] }) {
  const [open, setOpen] = useState(false)
  const [text, setText] = useState('')
  const [asked, setAsked] = useState<{ context: string; question: string; answer?: string } | null>(null)
  const root = useRef<HTMLElement>(null)
  const toggled = useRef(false)
  const id = useId()
  const reply = asked?.context === context.id ? asked : null

  useEffect(() => {
    if (toggled.current) root.current?.querySelector<HTMLElement>(open ? '[data-collapse]' : '[data-expand]')?.focus({ preventScroll: true })
  }, [open])

  const toggle = (next: boolean) => {
    toggled.current = true
    setOpen(next)
  }

  const send = () => {
    const question = text.trim()
    const words = question.toLocaleLowerCase('az')
    setAsked({ context: context.id, question, answer: knows.find(({ stems }) => stems.some((stem) => words.includes(stem)))?.answer })
    setText('')
  }

  return (
    <aside
      ref={root}
      data-govai-panel
      aria-label="GovAI köməkçi"
      className={cx(s.root, open && s.open)}
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) toggle(false)
      }}
    >
      <button type="button" data-expand className={s.pill} aria-expanded={open} aria-controls={id} onClick={() => toggle(true)}>
        <GovAiOrb size={40} />
        <span>{context.title}</span>
      </button>

      <div id={id} className={s.card}>
        <div className={s.head}>
          <GovAiOrb size={32} />
          <p className={s.name}>GovAI köməkçi</p>
          <button type="button" data-collapse className={s.collapse} aria-label="Köməkçini yığ" onClick={() => toggle(false)}>
            <MaskIcon src={minus} size={20} />
          </button>
        </div>

        {/* Read out when the situation changes or an answer comes */}
        <div role="status" className={s.live}>
          {reply ? (
            <div key="cavab" className={s.said}>
              <p className={s.asked}>{reply.question}</p>
              <p className={s.answer}>{reply.answer ?? 'Bu suala burada cavab verə bilmirəm. GovAI söhbətində soruşsanız, bu səhifədən çıxacaqsınız.'}</p>
            </div>
          ) : (
            <div key={context.id} className={s.said}>
              <h2 className={s.title}>{context.title}</h2>
              <p className={s.note}>{context.note}</p>
            </div>
          )}
        </div>

        {reply ? (
          <div className={s.replyActions}>
            {!reply.answer && (
              <Button onClick={() => askGovAi(reply.question)}>Söhbətdə soruş</Button>
            )}
            <Button variant="secondary" onClick={() => setAsked(null)}>
              Geri
            </Button>
          </div>
        ) : (
          <>
            {context.visual}
            {context.action && <Button onClick={context.action.onClick}>{context.action.label}</Button>}
            {context.steps && (
              <ol className={s.steps}>
                {context.steps.items.map((step, i) => {
                  const current = i + 1 === context.steps?.current
                  return (
                    <li key={step.title} aria-current={current ? 'step' : undefined} className={cx(s.step, current && s.current)}>
                      <span aria-hidden="true" className={s.number}>
                        {i + 1}
                      </span>
                      <span className={s.stepText}>
                        <span className={s.stepTitle}>{step.title}</span>
                        <span className={s.stepNote}>{step.note}</span>
                      </span>
                    </li>
                  )
                })}
              </ol>
            )}
            {context.tip && (
              <div className={s.tip}>
                <h3 className={s.stepTitle}>{context.tip.question}</h3>
                <p className={s.answer}>{context.tip.answer}</p>
              </div>
            )}
            {context.faq && (
              <div className={s.faq}>
                {context.faq.map((item) => (
                  <details key={item.question} name={`${id}-faq`}>
                    <summary className={s.row}>
                      {item.question}
                      <MaskIcon src={chevronDown} size={20} className={s.chevron} />
                    </summary>
                    <p className={s.answer}>{item.answer}</p>
                  </details>
                ))}
              </div>
            )}
            {context.links && (
              <ul className={s.faq}>
                {context.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className={s.row}>
                      {link.label}
                      <MaskIcon src={chevronRight} size={20} className={s.chevron} />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </>
        )}

        <GovAiInput value={text} onChange={setText} onSend={send} compact placeholder="Sual verin..." />
      </div>
    </aside>
  )
}

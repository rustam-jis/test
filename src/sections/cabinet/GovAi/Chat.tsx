import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import history from '../../../assets/icons/history.svg'
import { GovAiInput } from '../../../components/GovAi/GovAiInput'
import { GovAiOrb } from '../../../components/GovAi/GovAiOrb'
import { IconButton } from '../../../components/IconButton/IconButton'
import { MaskIcon } from '../../../components/MaskIcon/MaskIcon'
import { cabinetUser } from '../../../data/cabinet'
import { askHref, chatIcons, confirmed, govAiHistoryHref, starters, tasks, type Block, type Message } from '../../../data/govAi'
import { cx } from '../../../lib/cx'
import { openChat, send, showInAddress, update } from '../../../lib/govAi'
import { BlockView, Feedback } from './Blocks'
import { GovAiHeader } from './GovAiHeader'
import s from './GovAi.module.css'

/** How long "Düşünürəm..." stays, ms: the demo answer is ready at once. */
const THINKING = 1600

/** GovAI chat (Figma 651:3675–4970): empty, typing, thinking, answer, a request to confirm, done. */
export function ChatView() {
  const [{ chat, thinking }, setView] = useState(() => {
    const { chat, fresh } = openChat()
    return { chat, thinking: fresh }
  })
  const [draft, setDraft] = useState('')
  const thread = useRef<HTMLDivElement>(null)
  const count = chat?.messages.length ?? 0

  useEffect(() => {
    if (!thinking) return
    const timer = window.setTimeout(() => setView((view) => ({ ...view, thinking: false })), THINKING)
    return () => window.clearTimeout(timer)
  }, [thinking, count])

  // The newest question stays at the top of the thread, its answer under it
  useLayoutEffect(() => {
    const box = thread.current
    const questions = box?.querySelectorAll<HTMLElement>('[data-turn]')
    const last = questions?.[questions.length - 1]
    if (box && last) box.scrollTo({ top: last.offsetTop - box.offsetTop - parseFloat(getComputedStyle(box).paddingTop) })
  }, [count, thinking])

  const ask = (question: string) => {
    const next = send(chat, question)
    showInAddress(next.id)
    setView({ chat: next, thinking: true })
  }

  const submit = () => {
    ask(draft.trim())
    setDraft('')
  }

  /** Changes one block of a stored message; `null` takes it out. */
  const withBlock = (messages: Message[], at: number, block: number, next: Block | null) =>
    messages.map((message, i) =>
      i === at && message.from === 'ai' ? { ...message, blocks: message.blocks.flatMap((item, j) => (j === block ? (next ? [next] : []) : [item])) } : message,
    )

  const typing = draft !== ''

  return (
    <div className={cx(s.page, chat ? s.talking : typing && s.writing)}>
      <GovAiHeader mark={<GovAiOrb size={32} />} title="GovAI">
        <IconButton icon={history} label="Söhbət tarixçəsi" href={govAiHistoryHref} />
      </GovAiHeader>

      {chat ? (
        <div ref={thread} className={s.thread} role="log" aria-label="Söhbət" tabIndex={0}>
          {chat.messages.map((message, at) => {
            if (message.from === 'user') {
              return (
                <p key={at} className={s.question} data-turn>
                  {message.text}
                </p>
              )
            }
            const waiting = thinking && at === count - 1
            return (
              <div key={at} className={s.answer} data-turn={chat.messages[at - 1]?.from === 'ai' ? '' : undefined}>
                <GovAiOrb size={32} busy={waiting} />
                {waiting ? (
                  <div className={s.thinking}>
                    <p className={s.thinkingTitle}>Düşünürəm...</p>
                    <p className={s.thinkingNote}>{message.working}</p>
                  </div>
                ) : (
                  <div className={s.content}>
                    {message.blocks.map((block, i) => (
                      <BlockView
                        key={i}
                        block={block}
                        actions={{
                          busy: thinking,
                          ask,
                          dismiss: () => setView({ chat: update(chat, {}, withBlock(chat.messages, at, i, null)), thinking: false }),
                          edit: (values) => {
                            if (block.type === 'request') setView({ chat: update(chat, {}, withBlock(chat.messages, at, i, { ...block, values })), thinking: false })
                          },
                          confirm: () => {
                            if (block.type !== 'request') return
                            const { message: done, summary } = confirmed(block.request, block.values)
                            const messages = [...withBlock(chat.messages, at, i, { ...block, confirmed: true }), done]
                            setView({ chat: update(chat, { note: summary.note, status: summary.status }, messages), thinking: true })
                          },
                        }}
                      />
                    ))}
                    {message.feedback && <Feedback text={message.blocks.map((block) => (block.type === 'text' ? block.text : block.type === 'steps' ? block.items.join('\n') : '')).filter(Boolean).join('\n')} />}
                  </div>
                )}
              </div>
            )
          })}
        </div>
      ) : (
        <div className={s.greeting}>
          <GovAiOrb size={88} />
          <div>
            <p className={s.hello}>Salam, {cabinetUser.firstName}!</p>
            <h2 className={s.prompt}>İstədiyinizi soruşun</h2>
          </div>
        </div>
      )}

      <GovAiInput value={draft} onChange={setDraft} onSend={submit} busy={thinking} />

      {!chat && !typing && (
        <>
          <ul className={s.starters} aria-label="Mövzular">
            {starters.map(({ label, question }) => (
              <li key={label}>
                <button type="button" className={s.starter} onClick={() => setDraft(question)}>
                  {label}
                </button>
              </li>
            ))}
          </ul>
          <section aria-labelledby="govai-tapsiriqlar" className={s.tasks}>
            <h2 id="govai-tapsiriqlar" className={s.groupTitle}>
              Sizin yerinizə edə bilərəm
            </h2>
            <ul className={s.taskList}>
              {tasks.map((task) => (
                <li key={task.question}>
                  <a href={askHref(task.question)} className={cx(s.card, s.task)}>
                    <span className={cx(s.rowIcon, s[task.accent])}>
                      <MaskIcon src={chatIcons[task.icon]} size={20} />
                    </span>
                    <span className={s.taskText}>
                      <span className={s.rowTitle}>{task.title}</span>
                      <span className={s.rowNote}>{task.note}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        </>
      )}
      <p className={s.warning}>GovAI səhv edə bilər. Müraciəti göndərməzdən əvvəl məlumatları yoxlayın.</p>
    </div>
  )
}

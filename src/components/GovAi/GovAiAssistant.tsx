import { useEffect, useRef, useState } from 'react'
import chevronRight from '../../assets/icons/chevron-right.svg'
import minus from '../../assets/icons/minus.svg'
import { assistants, type AssistantId } from '../../data/govAi'
import { Button } from '../Button/Button'
import { MaskIcon } from '../MaskIcon/MaskIcon'
import { GovAiOrb } from './GovAiOrb'
import s from './GovAiAssistant.module.css'

/**
 * Kit `GovAI / assistant`: stays at the bottom right of a section with a question that fits it.
 * Collapsed — the question in a pill; open — the answer in one click and three quick links.
 */
export function GovAiAssistant({ section }: { section: AssistantId }) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLElement>(null)
  const toggled = useRef(false)
  const { question, note, action, links } = assistants[section]

  // The button that was pressed is gone: focus goes to the one that undoes it
  useEffect(() => {
    if (toggled.current) root.current?.querySelector<HTMLElement>('[data-toggle]')?.focus({ preventScroll: true })
  }, [open])

  const toggle = () => {
    toggled.current = true
    setOpen(!open)
  }

  return (
    <aside
      ref={root}
      className={s.root}
      data-govai-assistant
      aria-label="GovAI köməkçi"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && open) toggle()
      }}
    >
      {open ? (
        <div className={s.card}>
          <div className={s.head}>
            <GovAiOrb size={32} />
            <p className={s.name}>GovAI köməkçi</p>
            <button type="button" className={s.collapse} aria-label="Köməkçini yığ" aria-expanded data-toggle onClick={toggle}>
              <MaskIcon src={minus} size={20} />
            </button>
          </div>
          <div className={s.text}>
            <h2 className={s.question}>{question}</h2>
            <p className={s.note}>{note}</p>
          </div>
          <Button href={action.href}>{action.label}</Button>
          <div>
            <p className={s.linksTitle}>Sürətli keçidlər</p>
            <ul className={s.links}>
              {links.map((link) => (
                <li key={link.label}>
                  <a href={link.href} className={s.link}>
                    {link.label}
                    <MaskIcon src={chevronRight} size={20} className={s.chevron} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      ) : (
        <button type="button" className={s.pill} aria-expanded={false} data-toggle onClick={toggle}>
          <GovAiOrb size={40} />
          {question}
        </button>
      )}
    </aside>
  )
}

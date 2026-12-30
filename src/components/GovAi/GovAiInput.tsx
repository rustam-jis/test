import { useEffect, useRef, type KeyboardEvent } from 'react'
import arrowUp from '../../assets/icons/arrow-up.svg'
import mic from '../../assets/icons/mic.svg'
import { cx } from '../../lib/cx'
import { MaskIcon } from '../MaskIcon/MaskIcon'
import { GovAiOrb } from './GovAiOrb'
import s from './GovAiInput.module.css'

type GovAiInputProps = {
  value: string
  onChange: (value: string) => void
  onSend: () => void
  /** GovAI is answering: the next question can be written, but not sent yet. */
  busy?: boolean
  /** Inside a panel: 52 high, a softer glow. */
  compact?: boolean
  /** A shorter one for a narrow place. */
  placeholder?: string
}

/** Kit `GovAI / input`: a 64 pill; once something is written — a 132 box with the send button. Enter sends, Shift + Enter starts a new line. */
export function GovAiInput({ value, onChange, onSend, busy, compact, placeholder = 'Süni intellektdən soruş...' }: GovAiInputProps) {
  const ref = useRef<HTMLTextAreaElement>(null)
  const typing = value !== ''
  const canSend = value.trim() !== '' && !busy

  // Grows with the text up to 160, then scrolls
  useEffect(() => {
    const field = ref.current
    if (!field) return
    field.style.height = 'auto'
    if (typing) field.style.height = `${Math.min(field.scrollHeight, 160)}px`
  }, [value, typing])

  const onKeyDown = (e: KeyboardEvent) => {
    if (e.key !== 'Enter' || e.shiftKey || e.nativeEvent.isComposing) return
    e.preventDefault()
    if (canSend) onSend()
  }

  return (
    <form
      className={cx(s.root, compact && s.compact, typing && s.typing)}
      onSubmit={(e) => {
        e.preventDefault()
        if (canSend) onSend()
        ref.current?.focus()
      }}
    >
      <span aria-hidden="true" className={s.glow} />
      <div className={s.field} onClick={() => ref.current?.focus()}>
        {!typing && <GovAiOrb size={compact ? 24 : 28} />}
        <textarea
          key="sual"
          ref={ref}
          rows={1}
          aria-label="GovAI-a sual"
          placeholder={placeholder}
          enterKeyHint="send"
          className={s.input}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={onKeyDown}
        />
        <div className={s.actions}>
          <button type="button" className={s.mic} aria-label="Səslə soruş">
            <MaskIcon src={mic} size={20} />
          </button>
          {typing && (
            <button type="submit" className={s.send} aria-label="Göndər" disabled={!canSend}>
              <MaskIcon src={arrowUp} size={20} />
            </button>
          )}
        </div>
      </div>
    </form>
  )
}

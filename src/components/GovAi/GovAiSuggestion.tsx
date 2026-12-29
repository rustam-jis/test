import { suggestion } from '../../data/govAi'
import { Button } from '../Button/Button'
import { GovAiOrb } from './GovAiOrb'
import s from './GovAiSuggestion.module.css'

/** Kit `GovAI / suggestion` — what GovAI offers to prepare today, on Ana səhifə under the search. */
export function GovAiSuggestion() {
  return (
    <section aria-label="GovAI təklifi" className={s.card}>
      <GovAiOrb size={40} />
      <div className={s.text}>
        <p className={s.title}>{suggestion.title}</p>
        <p className={s.note}>{suggestion.note}</p>
      </div>
      <Button href={suggestion.href} className={s.action}>
        {suggestion.action}
      </Button>
    </section>
  )
}

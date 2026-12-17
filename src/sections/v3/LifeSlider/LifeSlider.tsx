import arrowUpRight from '../../../assets/icons/arrow-up-right.svg'
import { MaskIcon } from '../../../components/MaskIcon/MaskIcon'
import { lifeStories, type LifeStory } from '../../../data/homeV3'
import s from './LifeSlider.module.css'

/** `kart · …` (Figma 326:8697): 300 × 400 photo, bottom shade, white chip, title + lead and an "aç" button. */
function StoryCard({ title, tag, icon, description, photo, href }: LifeStory) {
  return (
    <a href={href} className={s.card}>
      <img src={photo} alt="" className={s.photo} />
      <span className={s.shade} />
      <span className={s.chip}>
        <MaskIcon src={icon} size={16} />
        {tag}
      </span>
      <span className={s.bottom}>
        <span className={s.text}>
          <span className={s.title}>{title}</span>
          <span className={s.description}>{description}</span>
        </span>
        <span className={s.open} aria-hidden="true">
          <MaskIcon src={arrowUpRight} size={20} />
        </span>
      </span>
    </a>
  )
}

/**
 * V-3 "Həyat hadisələri" (Figma 360:36764, without its header) as an auto-playing carousel: the row starts on the
 * content edge and drifts left in an endless loop. The set is rendered twice so the loop is
 * seamless; the copy is inert (no focus, hidden from assistive tech). Hover or keyboard focus
 * pauses it; with reduced motion it is a plain sideways-scrolling row.
 */
export function LifeSlider() {
  return (
    <section className={s.section} aria-label="Həyat hadisələri">
      <div className={s.viewport}>
        <div className={s.track}>
          {[false, true].map((copy) => (
            <ul key={String(copy)} className={s.set} inert={copy} aria-hidden={copy || undefined}>
              {lifeStories.map((story) => (
                <li key={story.title} className={s.item}>
                  <StoryCard {...story} />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  )
}

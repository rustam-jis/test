import { SearchAi } from '../../../components/SearchAi/SearchAi'
import { searchChips } from '../../../data/home'
import s from './LifeHero.module.css'

/** V-3 hero (Figma 360:36599, without the social-proof row): display title, two-line lead and the AI search. */
export function LifeHero() {
  return (
    <section className={s.hero} aria-labelledby="v3-hero-title">
      <div className={s.heading}>
        <h1 id="v3-hero-title" className={s.title}>
          Həyatınızın hər anında yanınızdayıq
        </h1>
        <p className={s.subtitle}>
          Maşın aldınız, övladınız dünyaya gəldi, yoxsa ev sahibi oldunuz?
          <br className={s.break} /> Lazım olan bütün dövlət xidmətlərini bir yerdə topladıq.
        </p>
      </div>
      <SearchAi chips={searchChips} />
    </section>
  )
}

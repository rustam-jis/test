import { SearchAi } from '../../components/SearchAi/SearchAi'
import { searchChips } from '../../data/home'
import s from './Hero.module.css'

export function Hero() {
  return (
    <section className={s.hero} aria-labelledby="hero-title">
      <div className={s.heading}>
        <h1 id="hero-title" className={s.title}>
          Sizə necə kömək edə bilərəm?
        </h1>
        <p className={s.subtitle}>
          32 dövlət qurumunun 840-dan çox xidməti — süni intellekt əsaslı axtarışla saniyələr içində
        </p>
      </div>
      <SearchAi chips={searchChips} />
    </section>
  )
}

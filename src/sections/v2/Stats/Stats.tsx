import photoMezun from '../../../assets/v2/photo-mezun.png'
import photoTeqaud from '../../../assets/v2/photo-teqaud.png'
import photoAile from '../../../assets/v2/photo-aile.png'
import photo4 from '../../../assets/v2/photo-4.png'
import chartButton from '../../../assets/v2/icon-button-chart.svg'
import { Avatar } from '../../../components/Avatar/Avatar'
import { statsAgencyLogos } from '../../../data/homeV2'
import { cx } from '../../../lib/cx'
import s from './Stats.module.css'

const citizens = [photoTeqaud, photoMezun, photoAile, photo4]

/** Figma `Rəqəmlərlə mygov` (352:8532): photo + 840+, satisfaction quote, users and agencies cards (3 × 380, gap 20). */
export function Stats() {
  return (
    <section className={s.section} aria-label="Rəqəmlərlə mygov">
      <article data-fade className={cx(s.card, s.photoCard)}>
        <img src={photoMezun} alt="" className={s.photo} />
        {/* Kit icon-button bg=white, 40 */}
        <a href="#" className={s.iconButton} aria-label="Statistikaya bax">
          <img src={chartButton} width={40} height={40} alt="" />
        </a>
        <div className={s.statBox}>
          <p className={s.number}>840+</p>
          <p className={s.statText}>32 dövlət qurumunun xidmətləri bir platformada. 7/24 onlayn.</p>
        </div>
      </article>

      <article data-fade className={cx(s.card, s.quoteCard)}>
        <p className={s.label}>Vətəndaş məmnuniyyəti</p>
        <p className={s.number}>98%</p>
        <span className={s.spacer} />
        <span className={s.avatars}>
          {citizens.map((src) => (
            <Avatar key={src} size={48} photo={src} ring="var(--color-bg-primary)" className={s.stacked} />
          ))}
        </span>
        <blockquote className={s.quote}>“Uşağımın doğum şəhadətnaməsini evdən çıxmadan, 10 dəqiqəyə aldım.”</blockquote>
        <p className={s.author}>— Aysel M., Gəncə</p>
      </article>

      <div className={s.column}>
        <article data-fade className={cx(s.card, s.usersCard)}>
          <p className={s.label}>Qeydiyyatlı istifadəçi</p>
          <p className={s.number}>5 mln+</p>
          <span className={s.spacer} />
          <p className={s.statText}>Hər ay yüz minlərlə müraciət mygov vasitəsilə onlayn, növbəsiz icra olunur.</p>
        </article>

        <article data-fade className={cx(s.card, s.agenciesCard)}>
          <div className={s.agenciesText}>
            <p className={s.label}>Dövlət qurumu</p>
            <span className={s.avatars}>
              {statsAgencyLogos.map((logo) => (
                <Avatar key={logo.src} size={48} logo={logo} ring="var(--color-blue-900)" className={cx(s.stacked, s.agency)} />
              ))}
            </span>
          </div>
          <p className={s.number}>32</p>
        </article>
      </div>
    </section>
  )
}

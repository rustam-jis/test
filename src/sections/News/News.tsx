import arrowRight from '../../assets/icons/arrow-right.svg'
import { BlockHeader } from '../../components/BlockHeader/BlockHeader'
import { Button } from '../../components/Button/Button'
import { NewsCard } from '../../components/NewsCard/NewsCard'
import { news } from '../../data/home'
import s from './News.module.css'

export function News() {
  return (
    <section className={s.section} aria-labelledby="news-title">
      <BlockHeader
        id="news-title"
        className={s.header}
        title={
          <>
            Xəbərlər<span className={s.desktopOnly}> və Yeniliklər</span>
          </>
        }
        subtitle="Süni intellekt əsaslı axtarışdan istifadə edin"
        action={
          <Button href="#" iconRight={arrowRight}>
            Bütün xəbərlər
          </Button>
        }
      />
      <div data-fade-items className={s.list}>
        {news.map((item) => (
          <NewsCard key={item.id} item={item} className={s.card} />
        ))}
      </div>
      <div className={s.mobileAction}>
        <Button href="#" iconRight={arrowRight}>
          Bütün xəbərlər
        </Button>
      </div>
    </section>
  )
}

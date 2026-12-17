import { useId, useState, type ReactNode } from 'react'
import historyIcon from '../../assets/icons/history.svg'
import closeIcon from '../../assets/icons/close.svg'
import sparkles16 from '../../assets/icons/sparkles-16.svg'
import sparkles18 from '../../assets/icons/sparkles-18.svg'
import cornerDownLeft from '../../assets/icons/corner-down-left.svg'
import chevronRight from '../../assets/icons/chevron-right.svg'
import arrowRight16 from '../../assets/icons/arrow-right-16.svg'
import arrowRight16Contrast from '../../assets/icons/arrow-right-16-contrast.svg'
import thumbsUp from '../../assets/icons/thumbs-up.svg'
import thumbsDown from '../../assets/icons/thumbs-down.svg'
import type { AiAnswer, SearchResults } from '../../data/search'
import { cx } from '../../lib/cx'
import { Button } from '../Button/Button'
import { MaskIcon } from '../MaskIcon/MaskIcon'
import s from './SearchPanel.module.css'

/* Elements marked `data-nav` take part in ↑/↓ navigation (see SearchAi). */

function Group({ title, className, children }: { title: string; className?: string; children: ReactNode }) {
  const id = useId()
  return (
    <div role="group" aria-labelledby={id} className={className}>
      <p id={id} className={s.sectionTitle}>
        {title}
      </p>
      {children}
    </div>
  )
}

function Divider() {
  return <hr className={s.divider} />
}

function AiBadge() {
  return (
    <span className={s.aiBadge}>
      <MaskIcon src={sparkles18} size={18} className={s.brandIcon} />
    </span>
  )
}

function ResultRow({ logo, title, meta }: { logo: string; title: string; meta: string }) {
  return (
    <a href="#" className={s.resultRow} data-nav>
      <span className={s.avatar}>
        <img src={logo} alt="" className={s.avatarLogo} />
      </span>
      <span className={s.rowBody}>
        <span className={s.rowTitle}>{title}</span>
        <span className={s.rowMeta}>{meta}</span>
      </span>
      <MaskIcon src={chevronRight} size={20} className={s.chevron} />
    </a>
  )
}

/* ── state=focus ───────────────────────────────────────── */

type FocusViewProps = {
  recent: string[]
  popular: string[]
  onPick: (value: string) => void
  onRemove: (value: string) => void
}

export function FocusView({ recent, popular, onPick, onRemove }: FocusViewProps) {
  return (
    <>
      {recent.length > 0 && (
        <Group title="Son axtarışlar" className={s.listGroup}>
          <ul className={s.list}>
            {recent.map((item) => (
              <li key={item} className={s.recentRow}>
                <button type="button" className={s.recentMain} data-nav onClick={() => onPick(item)}>
                  <MaskIcon src={historyIcon} size={20} className={s.brandIcon} />
                  <span className={s.recentText}>{item}</span>
                </button>
                <button
                  type="button"
                  className={s.recentRemove}
                  data-nav
                  aria-label={`“${item}” axtarışını sil`}
                  onClick={() => onRemove(item)}
                >
                  <MaskIcon src={closeIcon} size={20} />
                </button>
              </li>
            ))}
          </ul>
        </Group>
      )}

      <Group title="Populyar axtarışlar">
        <ul className={cx(s.chips, s.popular)}>
          {popular.map((item) => (
            <li key={item}>
              <button type="button" className={s.chip} data-nav onClick={() => onPick(item)}>
                {item}
              </button>
            </li>
          ))}
        </ul>
      </Group>

      <Divider />
      <p className={s.tip}>
        <MaskIcon src={sparkles16} size={16} className={s.brandIcon} />
        <span>Sualınızı adi dildə yazın — məsələn, “Pasportu necə dəyişə bilərəm?”</span>
      </p>
    </>
  )
}

/* ── state=typing ──────────────────────────────────────── */

const MAX_QUOTE = 28

/** “sürücülük vəs…” — the query being typed, shortened for the AI prompt row. */
function quote(query: string) {
  const short = query.length > MAX_QUOTE ? query.slice(0, MAX_QUOTE).trimEnd() : query
  return /[?.!…]$/.test(short) ? short : `${short}…`
}

export function TypingView({ query, results, onAsk }: { query: string; results: SearchResults; onAsk: () => void }) {
  const { services, agencies, total } = results
  return (
    <>
      <button type="button" className={s.aiRow} data-nav onClick={onAsk}>
        <AiBadge />
        <span className={s.aiText}>“{quote(query)}” barədə süni intellektdən soruşun</span>
        <span className={s.kbd} aria-hidden="true">
          Enter
          <MaskIcon src={cornerDownLeft} size={12} />
        </span>
      </button>

      {services.length > 0 && (
        <Group title="Xidmətlər" className={s.listGroup}>
          <ul className={cx(s.list, s.services)}>
            {services.slice(0, 3).map((service) => (
              <li key={service.title}>
                <ResultRow logo={service.logo} title={service.title} meta={service.agency} />
              </li>
            ))}
          </ul>
        </Group>
      )}

      {agencies.length > 0 && (
        <Group title="Qurumlar" className={s.listGroup}>
          <ul className={s.list}>
            {agencies.slice(0, 2).map((agency) => (
              <li key={agency.name}>
                <ResultRow logo={agency.logo} title={agency.name} meta={`${agency.serviceCount} xidmət`} />
              </li>
            ))}
          </ul>
        </Group>
      )}

      {total === 0 && <p className={s.sectionTitle}>Uyğun xidmət tapılmadı</p>}

      <Divider />
      <div className={s.footer}>
        {total > 0 && (
          <a href="#" className={s.footerLink} data-nav>
            <span className={s.desktopOnly}>Bütün nəticələri göstər</span>
            <span className={s.mobileOnly}>Bütün nəticələr</span>
            <MaskIcon src={arrowRight16} size={16} />
          </a>
        )}
        <span className={s.spacer} />
        <span className={s.count}>{total} nəticə</span>
      </div>
    </>
  )
}

/* ── state=result ──────────────────────────────────────── */

export function ResultView({ answer, total }: { answer: AiAnswer; total: number }) {
  const [feedback, setFeedback] = useState<'up' | 'down' | null>(null)
  const { text, steps, sources, service } = answer
  const toggle = (value: 'up' | 'down') => setFeedback((current) => (current === value ? null : value))

  return (
    <>
      <div className={s.answer}>
        <div className={s.answerHead}>
          <AiBadge />
          <p className={s.answerTitle}>Süni intellekt cavabı</p>
        </div>
        <p className={s.answerText}>{text}</p>
        {steps.length > 0 && (
          <ol className={s.steps}>
            {steps.map((step, i) => (
              <li key={step} className={s.step}>
                <span className={s.stepNo} aria-hidden="true">
                  {i + 1}
                </span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        )}
        {sources.length > 0 && (
          <div className={s.sources}>
            <p className={s.sourcesLabel}>Mənbələr:</p>
            <ul className={s.chips}>
              {sources.map((source) => (
                <li key={source}>
                  <a href="#" className={s.chip} data-nav>
                    {source}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {service && (
        <Group title="Uyğun xidmət" className={s.matchGroup}>
          <ResultRow
            logo={service.logo}
            title={service.title}
            meta={service.online ? `${service.agency} · Onlayn` : service.agency}
          />
        </Group>
      )}

      <Divider />
      <div className={s.resultFooter}>
        <div className={s.feedback}>
          <p className={s.feedbackLabel}>Cavab faydalı oldu?</p>
          <button
            type="button"
            className={s.iconButton}
            data-nav
            aria-label="Bəli, faydalı oldu"
            aria-pressed={feedback === 'up'}
            onClick={() => toggle('up')}
          >
            <MaskIcon src={thumbsUp} size={16} />
          </button>
          <button
            type="button"
            className={s.iconButton}
            data-nav
            aria-label="Xeyr, faydalı olmadı"
            aria-pressed={feedback === 'down'}
            onClick={() => toggle('down')}
          >
            <MaskIcon src={thumbsDown} size={16} />
          </button>
        </div>
        {total > 0 && (
          <Button href="#" size="small" iconRight={arrowRight16Contrast} className={s.allResults} data-nav>
            Bütün nəticələr ({total})
          </Button>
        )}
      </div>
    </>
  )
}

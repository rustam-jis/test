import type { ReactNode } from 'react'
import headset from '../../assets/cabinet/icons/headset-24.svg'
import chevronRight from '../../assets/icons/chevron-right.svg'
import { popularRows, searchCabinet, similarRows, type SearchRow } from '../../data/cabinetSearch'
import { supportHref } from '../../data/cabinetPayments'
import { cx } from '../../lib/cx'
import { GovAiOrb } from '../GovAi/GovAiOrb'
import { MaskIcon } from '../MaskIcon/MaskIcon'
import s from './CabinetPanel.module.css'

/* Panels of the cabinet search (kit `search / GovAI`, website 652:4734–6061). `data-nav` — see SearchAi. */

type PanelProps = {
  query: string
  recent: string[]
  onPick: (value: string) => void
  /** Opens GovAI, with the question when something is written. */
  onAsk: () => void
  /** A result was opened: the search is kept as recent. */
  onOpen: () => void
}

export function CabinetPanel({ query, recent, onPick, onAsk, onOpen }: PanelProps) {
  if (!query) {
    return (
      <>
        {recent.length > 0 && (
          <Group title="Son axtarışlarınız">
            <ul className={s.chips}>
              {recent.map((item) => (
                <li key={item}>
                  <button type="button" className={s.chip} data-nav onClick={() => onPick(item)}>
                    {item}
                  </button>
                </li>
              ))}
            </ul>
          </Group>
        )}
        <Group title="Ən çox axtarılan">
          <Rows rows={popularRows(recent.length ? 2 : 3)} />
        </Group>
        <Ask title="Süni intellektdən soruşun" onAsk={onAsk} />
      </>
    )
  }

  const groups = searchCabinet(query)
  const ask = <Ask title={`“${query}” barədə süni intellektdən soruşun`} onAsk={onAsk} />
  if (groups.length > 0) {
    return (
      <>
        {ask}
        {groups.map((group) => (
          <Group key={group.title} title={group.title}>
            <Rows rows={group.rows} onOpen={onOpen} />
          </Group>
        ))}
      </>
    )
  }

  const similar = similarRows(query)
  return (
    <>
      <div className={s.none}>
        <p className={s.noneTitle}>“{query}” üzrə məlumat tapılmadı</p>
        <p className={s.noneNote}>{similar.length ? 'Süni intellektdən soruşun və ya oxşar xidmətlərə baxın' : 'Süni intellektdən soruşun və ya dəstəyə yazın'}</p>
      </div>
      {ask}
      {similar.length > 0 && (
        <Group title="Oxşar məlumatlar">
          <Rows rows={similar} onOpen={onOpen} />
        </Group>
      )}
      <Group title="Kömək">
        <Rows rows={[{ title: 'mygov dəstək', note: 'Canlı çata və ya operatora bağlanın', icon: headset, href: supportHref }]} />
      </Group>
    </>
  )
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div role="group" aria-label={title}>
      <p className={s.groupTitle}>{title}</p>
      {children}
    </div>
  )
}

function Rows({ rows, onOpen }: { rows: SearchRow[]; onOpen?: () => void }) {
  return (
    <ul>
      {rows.map((row) => (
        <li key={row.title + row.href + (row.note ?? '')}>
          <a href={row.href} className={s.row} data-nav onClick={onOpen}>
            <span className={s.icon}>
              <MaskIcon src={row.icon} size={20} />
            </span>
            <span className={s.text}>
              <span className={s.title}>{row.title}</span>
              {row.note && <span className={s.note}>{row.note}</span>}
            </span>
            <MaskIcon src={chevronRight} size={20} className={s.chevron} />
          </a>
        </li>
      ))}
    </ul>
  )
}

/** Kit `GovAI / ask row` inside the panel. */
function Ask({ title, onAsk }: { title: string; onAsk: () => void }) {
  return (
    <button type="button" className={cx(s.row, s.ask)} data-nav onClick={onAsk}>
      <GovAiOrb size={40} />
      <span className={s.text}>
        <span className={s.title}>{title}</span>
        <span className={s.note}>Cavab verir və müraciəti sizin yerinizə hazırlayır</span>
      </span>
      <MaskIcon src={chevronRight} size={20} className={s.chevron} />
    </button>
  )
}

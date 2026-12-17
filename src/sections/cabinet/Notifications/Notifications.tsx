import { useEffect, useRef, useState } from 'react'
import closeIcon from '../../../assets/icons/close.svg'
import iconRead from '../../../assets/cabinet/icons/check-check-24.svg'
import iconTrash from '../../../assets/cabinet/icons/trash-2-24.svg'
import { Button } from '../../../components/Button/Button'
import { Checkbox } from '../../../components/Checkbox/Checkbox'
import { IconBig } from '../../../components/IconBig/IconBig'
import { IconButton } from '../../../components/IconButton/IconButton'
import { MaskIcon } from '../../../components/MaskIcon/MaskIcon'
import { PageIntro } from '../PageParts/PageParts'
import { matches, SearchField } from '../../../components/SearchField/SearchField'
import { Tabs } from '../../../components/Tabs/Tabs'
import { notificationTabs, type CitizenNotification } from '../../../data/notifications'
import { cx } from '../../../lib/cx'
import { markRead, remove, useNotifications } from '../../../lib/notifications'
import s from './Notifications.module.css'

type Item = CitizenNotification & { unread: boolean }

/** Bildirişlər: tabs by kind, grouped by day; open one to read it, or select several to delete them. */
export function NotificationsView() {
  const items = useNotifications()
  const [tab, setTab] = useState<(typeof notificationTabs)[number]['id']>('hamisi')
  const [selecting, setSelecting] = useState(false)
  const [selected, setSelected] = useState<string[]>([])
  const [open, setOpen] = useState<Item | null>(null)
  const [query, setQuery] = useState('')

  const visible = items.filter((item) => (tab === 'hamisi' || item.category === tab) && matches(query, item.title, item.text))
  const unreadOf = (id: string) => items.filter((item) => item.unread && (id === 'hamisi' || item.category === id)).length
  const days = [...new Set(visible.map((item) => item.date))]
  const allSelected = visible.length > 0 && visible.every((item) => selected.includes(item.id))
  const unread = unreadOf('hamisi')

  const stopSelecting = () => {
    setSelecting(false)
    setSelected([])
  }
  const toggle = (id: string, on: boolean) => setSelected(on ? [...selected, id] : selected.filter((x) => x !== id))
  const openItem = (item: Item) => {
    setOpen(item)
    markRead([item.id])
  }

  return (
    <>
      <PageIntro
        title="Bildirişlər"
        actions={
        <div className={s.actions}>
          {selecting ? (
            <button type="button" className={s.textButton} onClick={stopSelecting}>
              Ləğv et
            </button>
          ) : (
            <>
              {unread > 0 && (
                <button type="button" className={s.textButton} onClick={() => markRead(items.map((item) => item.id))}>
                  <MaskIcon src={iconRead} size={20} />
                  Hamısını oxunmuş et
                </button>
              )}
              {items.length > 0 && (
                <button type="button" className={s.textButton} onClick={() => setSelecting(true)}>
                  <MaskIcon src={iconTrash} size={20} />
                  Sil
                </button>
              )}
            </>
          )}
        </div>
        }
      >
        <SearchField label="Bildirişlərdə axtar" placeholder="Bildirişlərdə axtar..." value={query} onChange={setQuery} />
      </PageIntro>

      <section aria-label="Bildirişlər siyahısı" className={s.section}>
        <Tabs
          label="Bildiriş növləri"
          panelId="bildiris-siyahi"
          surface="page"
          value={tab}
          onChange={(id) => {
            setTab(id as typeof tab)
            setSelected([])
          }}
          items={notificationTabs.map((item) => {
            const count = unreadOf(item.id)
            return { id: item.id, label: count ? `${item.label} (${count})` : item.label }
          })}
        />
        <div id="bildiris-siyahi" role="tabpanel" aria-labelledby={`bildiris-siyahi-${tab}`} className={s.card}>
          {selecting && visible.length > 0 && (
            <div className={s.selectBar}>
              <div className={s.selectText}>
                <span className={s.rowTitle}>Hamısını seç</span>
                <span className={s.rowText}>
                  Seçilib: {selected.length} / {visible.length}
                </span>
              </div>
              <button
                type="button"
                className={s.delete}
                disabled={selected.length === 0}
                onClick={() => {
                  remove(selected)
                  stopSelecting()
                }}
              >
                Seçilmişləri sil{selected.length > 0 && ` (${selected.length})`}
              </button>
              <Checkbox label="Hamısını seç" checked={allSelected} onChange={(on) => setSelected(on ? visible.map((item) => item.id) : [])} />
            </div>
          )}
          {visible.length === 0 && <p className={s.empty}>{query.trim() ? `“${query.trim()}” üzrə bildiriş tapılmadı` : 'Bu bölmədə bildiriş yoxdur'}</p>}
          {days.map((day) => (
            <div key={day}>
              <h2 className={s.day}>{day}</h2>
              <ul className={s.list}>
                {visible
                  .filter((item) => item.date === day)
                  .map((item) =>
                    selecting ? (
                      <li key={item.id} className={s.item}>
                        <label className={s.row}>
                          <Summary item={item} />
                          <Checkbox label={item.title} checked={selected.includes(item.id)} onChange={(on) => toggle(item.id, on)} />
                        </label>
                      </li>
                    ) : (
                      <li key={item.id} className={s.item}>
                        <div className={s.row}>
                          <button type="button" className={s.open} onClick={() => openItem(item)} aria-label={`${item.title}${item.unread ? ', oxunmayıb' : ''}`}>
                            <Summary item={item} />
                          </button>
                          <div className={s.trailing}>
                            {item.action && (
                              <Button href={item.action.href} size="small" onClick={() => markRead([item.id])}>
                                {item.action.label}
                              </Button>
                            )}
                            <span className={s.time}>{item.time}</span>
                            <span className={cx(s.dot, item.unread && s.dotOn)} aria-hidden="true" />
                          </div>
                        </div>
                      </li>
                    ),
                  )}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <Detail item={open} onClose={() => setOpen(null)} />
    </>
  )
}

function Summary({ item }: { item: Item }) {
  return (
    <span className={s.summary}>
      <IconBig src={item.icon} className={cx(!item.unread && s.readIcon)} />
      <span className={s.text}>
        <span className={s.rowTitle}>{item.title}</span>
        <span className={s.rowText}>{item.text}</span>
      </span>
    </span>
  )
}

/** The opened notification — a dialog on desktop, a sheet from the bottom on phones. */
function Detail({ item, onClose }: { item: Item | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (item && !dialog.open) dialog.showModal()
    if (!item && dialog.open) dialog.close()
  }, [item])

  return (
    <dialog
      ref={ref}
      aria-labelledby="bildiris-basliq"
      className={s.dialog}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      {item && (
        <div className={s.dialogBody}>
          <div className={s.dialogHead}>
            <h2 id="bildiris-basliq" className={s.dialogTitle}>
              {item.title}
            </h2>
            <IconButton icon={closeIcon} label="Bağla" bg="gray" onClick={onClose} />
          </div>
          <p className={s.dialogText}>{item.body}</p>
          <p className={s.rowText}>
            {item.date}, {item.time}
          </p>
          <div className={s.dialogActions}>
            {item.action && (
              <Button href={item.action.href} className={s.wide}>
                {item.action.label}
              </Button>
            )}
            <Button href="#" variant="secondary" className={s.wide}>
              Tarixçəyə keç
            </Button>
          </div>
        </div>
      )}
    </dialog>
  )
}

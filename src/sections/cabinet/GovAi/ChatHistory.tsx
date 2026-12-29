import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import arrowLeft from '../../../assets/icons/arrow-left.svg'
import ellipsis from '../../../assets/icons/ellipsis.svg'
import { Button } from '../../../components/Button/Button'
import { GovAiOrb } from '../../../components/GovAi/GovAiOrb'
import { IconButton } from '../../../components/IconButton/IconButton'
import { Lozenge } from '../../../components/Lozenge/Lozenge'
import { MaskIcon } from '../../../components/MaskIcon/MaskIcon'
import { matches, SearchField } from '../../../components/SearchField/SearchField'
import { Tabs } from '../../../components/Tabs/Tabs'
import { TextField } from '../../../components/TextField/TextField'
import { chatHref, chatIcons, govAiHref, type ChatGroup, type StoredChat } from '../../../data/govAi'
import { cx } from '../../../lib/cx'
import { askGovAi, deleteChat, renameChat, useChats } from '../../../lib/govAi'
import { Sheet } from '../Payments/Sheet'
import { GovAiHeader } from './GovAiHeader'
import s from './GovAi.module.css'

const filters = [
  { id: 'hamisi', label: 'Hamısı' },
  { id: 'waiting', label: 'Təsdiq gözləyir' },
  { id: 'done', label: 'Hazır olanlar' },
]
const groups: ChatGroup[] = ['Bu gün', 'Dünən', 'Son 7 gün', 'Daha əvvəl']

/** Söhbət tarixçəsi (Figma 735:61128–66896): search, status filter, chats by day; rename and delete in the row menu. */
export function ChatHistoryView() {
  const chats = useChats()
  const [query, setQuery] = useState('')
  const [filter, setFilter] = useState('hamisi')
  const [renaming, setRenaming] = useState<StoredChat | null>(null)
  const [deleting, setDeleting] = useState<StoredChat | null>(null)
  const searching = query.trim() !== ''
  const found = chats.filter((chat) => (filter === 'hamisi' || chat.status === filter) && matches(query, chat.title, chat.note))

  const list = (items: StoredChat[], withDay: boolean) => (
    <ul className={s.chats}>
      {items.map((chat) => (
        <ChatRow key={chat.id} chat={chat} withDay={withDay} onRename={() => setRenaming(chat)} onDelete={() => setDeleting(chat)} />
      ))}
    </ul>
  )

  return (
    <div className={s.page}>
      <GovAiHeader mark={<IconButton icon={arrowLeft} label="Geri: GovAI" href={govAiHref} />} title="Söhbət tarixçəsi" />

      {chats.length === 0 ? (
        <Empty title="Hələ söhbətiniz yoxdur" note="GovAI ilə yazışmalarınız burada saxlanılır">
          <Button href={govAiHref}>Yeni söhbət</Button>
        </Empty>
      ) : (
        <>
          <div className={s.tools}>
            <SearchField label="Söhbətlərdə axtar" placeholder="Söhbətlərdə axtar..." value={query} onChange={setQuery} />
            <Tabs label="Söhbətin vəziyyəti" surface="page" panelId="govai-sohbetler" items={filters} value={filter} onChange={setFilter} />
          </div>
          <div id="govai-sohbetler" role="tabpanel" aria-labelledby={`govai-sohbetler-${filter}`} className={s.groups}>
            <p role="status" className={searching && found.length ? s.groupTitle : 'visually-hidden'}>
              {searching && `${found.length} nəticə`}
            </p>
            {found.length === 0 ? (
              searching ? (
                <Empty title={`“${query.trim()}” üzrə söhbət tapılmadı`} note="Başqa sözlə axtarın və ya bunu GovAI-dan soruşun">
                  <Button onClick={() => askGovAi(query.trim())}>GovAI-dan soruş</Button>
                </Empty>
              ) : (
                <Empty title="Belə söhbət yoxdur" note="Başqa filtr seçin və ya yeni söhbət başlayın">
                  <Button href={govAiHref}>Yeni söhbət</Button>
                </Empty>
              )
            ) : searching ? (
              list(found, true)
            ) : (
              groups.map((group) => {
                const items = found.filter((chat) => chat.group === group)
                return (
                  items.length > 0 && (
                    <section key={group} className={s.group} aria-label={group}>
                      <h2 className={s.groupTitle}>{group}</h2>
                      {list(items, false)}
                    </section>
                  )
                )
              })
            )}
          </div>
        </>
      )}

      <Sheet open={renaming !== null} label="govai-ad" onClose={() => setRenaming(null)}>
        {renaming && <Rename chat={renaming} onClose={() => setRenaming(null)} />}
      </Sheet>
      <Sheet open={deleting !== null} label="govai-sil" onClose={() => setDeleting(null)}>
        <div className={s.dialogText}>
          <h2 id="govai-sil" className={s.dialogTitle}>
            Söhbət silinsin?
          </h2>
          <p className={s.dialogNote}>
            “{deleting?.title}” söhbəti tarixçədən silinəcək və geri qaytarılmayacaq. Təsdiqlədiyiniz müraciətlərə və sənədlərə təsir etmir.
          </p>
        </div>
        <div className={s.dialogButtons}>
          <Button variant="secondary" onClick={() => setDeleting(null)}>
            Ləğv et
          </Button>
          <Button
            variant="danger"
            onClick={() => {
              if (deleting) deleteChat(deleting.id)
              setDeleting(null)
            }}
          >
            Sil
          </Button>
        </div>
      </Sheet>
    </div>
  )
}

function Rename({ chat, onClose }: { chat: StoredChat; onClose: () => void }) {
  const [title, setTitle] = useState(chat.title)
  return (
    <form
      className={s.dialogForm}
      onSubmit={(e) => {
        e.preventDefault()
        if (!title.trim()) return
        renameChat(chat, title.trim())
        onClose()
      }}
    >
      <h2 id="govai-ad" className={s.dialogTitle}>
        Söhbətin adını dəyiş
      </h2>
      <TextField label="Söhbətin adı" value={title} onChange={setTitle} maxLength={60} autoFocus />
      <div className={s.dialogButtons}>
        <Button variant="secondary" onClick={onClose}>
          Ləğv et
        </Button>
        <Button type="submit" disabled={!title.trim()}>
          Yadda saxla
        </Button>
      </div>
    </form>
  )
}

/** Kit `GovAI / chat row`: the whole row opens the chat, the menu stands above that link. */
function ChatRow({ chat, withDay, onRename, onDelete }: { chat: StoredChat; withDay: boolean; onRename: () => void; onDelete: () => void }) {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!open) return
    root.current?.querySelector<HTMLElement>('[role=menuitem]')?.focus()
    const close = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('pointerdown', close)
    return () => document.removeEventListener('pointerdown', close)
  }, [open])

  const onKeyDown = (e: KeyboardEvent) => {
    if (!open) return
    if (e.key === 'Escape' || e.key === 'Tab') {
      if (e.key === 'Escape') e.preventDefault()
      setOpen(false)
      root.current?.querySelector('button')?.focus()
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      const items = Array.from(root.current?.querySelectorAll<HTMLElement>('[role=menuitem]') ?? [])
      items[(items.indexOf(document.activeElement as HTMLElement) + 1) % items.length]?.focus()
    }
  }

  const choose = (action: () => void) => () => {
    setOpen(false)
    action()
  }

  const day = withDay && (chat.group === 'Bu gün' || chat.group === 'Dünən') ? `${chat.group}, ` : ''
  return (
    <li className={cx(s.card, s.row, s.chat, open && s.chatOpen)}>
      <span className={s.rowIcon}>
        <MaskIcon src={chatIcons[chat.icon]} size={20} />
      </span>
      <span className={s.rowText}>
        <a href={chatHref(chat.id)} className={cx(s.rowTitle, s.chatLink)}>
          {chat.title}
        </a>
        <span className={s.rowNote}>{chat.note}</span>
      </span>
      <span className={s.chatMeta}>
        {chat.status && <Lozenge type={chat.status === 'done' ? 'positive' : 'warning'}>{chat.status === 'done' ? 'Hazırdır' : 'Təsdiq gözləyir'}</Lozenge>}
        <span className={s.chatTime}>
          {day}
          {chat.time}
        </span>
      </span>
      <div ref={root} className={s.menuRoot} onKeyDown={onKeyDown}>
        <button type="button" className={s.menuButton} aria-label={`${chat.title}: əməliyyatlar`} aria-haspopup="menu" aria-expanded={open} onClick={() => setOpen(!open)}>
          <MaskIcon src={ellipsis} size={20} />
        </button>
        {open && (
          <div role="menu" className={s.menu}>
            <button type="button" role="menuitem" onClick={choose(onRename)}>
              Adını dəyiş
            </button>
            <button type="button" role="menuitem" className={s.menuDanger} onClick={choose(onDelete)}>
              Sil
            </button>
          </div>
        )}
      </div>
    </li>
  )
}

function Empty({ title, note, children }: { title: string; note: string; children: React.ReactNode }) {
  return (
    <div className={s.empty}>
      <GovAiOrb size={88} />
      <div className={s.emptyText}>
        <p className={s.emptyTitle}>{title}</p>
        <p className={s.dialogNote}>{note}</p>
      </div>
      {children}
    </div>
  )
}

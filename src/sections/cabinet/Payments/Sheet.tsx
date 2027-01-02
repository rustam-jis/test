import { useEffect, useRef, type ReactNode } from 'react'
import closeIcon from '../../../assets/icons/close.svg'
import { IconButton } from '../../../components/IconButton/IconButton'
import { ListItem, ListItems } from '../../../components/ListItem/ListItem'
import { MaskIcon } from '../../../components/MaskIcon/MaskIcon'
import { cx } from '../../../lib/cx'
import s from './Sheet.module.css'

/** A dialog on desktop, a sheet from the bottom on phones. `label` — id of its title. `narrow`: 380 wide, r24, no padding of its own. */
export function Sheet({ open, label, onClose, narrow, className, children }: { narrow?: boolean; open: boolean; label: string; onClose: () => void; className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = ref.current
    if (!dialog) return
    if (open && !dialog.open) dialog.showModal()
    if (!open && dialog.open) dialog.close()
  }, [open])
  return (
    <dialog
      ref={ref}
      aria-labelledby={label}
      className={cx(s.dialog, narrow && s.narrow)}
      onClose={onClose}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div className={cx(!narrow && s.body, className)}>{children}</div>
    </dialog>
  )
}

/** Title, a line under it and the close button. */
export function SheetHead({ id, title, caption, onClose }: { id: string; title: string; caption: string; onClose: () => void }) {
  return (
    <div className={s.head}>
      <div className={s.title}>
        <h2 id={id} className={s.heading}>
          {title}
        </h2>
        <span className={s.caption}>{caption}</span>
      </div>
      <IconButton icon={closeIcon} label="Bağla" bg="gray" onClick={onClose} />
    </div>
  )
}

/** What can be done from the dialog (Figma `əməliyyatlar`): a brand tint box, plain 24px icons, no dividers. */
export function SheetActions({ label, actions }: { label: string; actions: { icon: string; title: string; href: string }[] }) {
  return (
    <div className={s.actions}>
      <ListItems label={label}>
        {actions.map(({ icon, title, href }) => (
          <ListItem key={title} href={href} leading={<MaskIcon src={icon} size={24} className={s.actionIcon} />} title={title} />
        ))}
      </ListItems>
    </div>
  )
}

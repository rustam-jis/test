import { useState, type ReactNode } from 'react'
import arrowLeft from '../../../assets/icons/arrow-left.svg'
import chevronDown from '../../../assets/icons/chevron-down.svg'
import { Breadcrumb } from '../../../components/Breadcrumb/Breadcrumb'
import { IconButton } from '../../../components/IconButton/IconButton'
import { MaskIcon } from '../../../components/MaskIcon/MaskIcon'
import { cx } from '../../../lib/cx'
import s from './PageParts.module.css'

/* Building blocks of the cabinet's inner pages (Sənədlərim, Məşğulluq). */

export function PageTitle({ id, children }: { id: string; children: ReactNode }) {
  return (
    <h2 id={id} className={s.heading}>
      {children}
    </h2>
  )
}

/** White card; with a title it becomes a named section. Kit list items inside bring their own 16px padding. */
export function Card({ id, title, action, children }: { children?: ReactNode } & ({ id: string; title: string; action?: ReactNode } | { id?: never; title?: never; action?: never })) {
  if (!title) return <div className={s.card}>{children}</div>
  return (
    <section aria-labelledby={id} className={s.card}>
      <div className={s.cardHeader}>
        <PageTitle id={id}>{title}</PageTitle>
        {action}
      </div>
      {children}
    </section>
  )
}

/** Breadcrumb, then the back button (to the level above), the page title with its status and main action. */
export function PageHeader({ links, title, status, action }: { links: { label: string; href: string }[]; title: string; status?: ReactNode; action?: ReactNode }) {
  const parent = links[links.length - 1]
  return (
    <header className={s.pageHeader}>
      <Breadcrumb links={links} current={title} />
      <div className={s.titleRow}>
        <IconButton icon={arrowLeft} label={`Geri: ${parent.label}`} href={parent.href} className={s.back} />
        <div className={s.titleText}>
          <h1 className={s.heading}>{title}</h1>
          {status}
        </div>
        {action}
      </div>
    </header>
  )
}

/** "Müddəti bitmiş" — closed until asked for. */
export function ExpiredCard({ count, children }: { count: number; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <Card
      id="muddeti-bitmis"
      title="Müddəti bitmiş"
      action={
        <button type="button" aria-expanded={open} aria-controls="muddeti-bitmis-siyahi" className={s.toggle} onClick={() => setOpen(!open)}>
          {open ? 'Gizlət' : `Hamısı (${count})`}
          <MaskIcon src={chevronDown} size={20} className={cx(s.toggleIcon, open && s.toggleOpen)} />
        </button>
      }
    >
      <div id="muddeti-bitmis-siyahi" hidden={!open}>
        {children}
      </div>
    </Card>
  )
}

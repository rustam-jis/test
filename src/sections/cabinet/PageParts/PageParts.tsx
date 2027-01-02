import { useState, type ReactNode } from 'react'
import arrowLeft from '../../../assets/icons/arrow-left.svg'
import chevronDown from '../../../assets/icons/chevron-down.svg'
import { Breadcrumb } from '../../../components/Breadcrumb/Breadcrumb'
import { IconButton } from '../../../components/IconButton/IconButton'
import { MaskIcon } from '../../../components/MaskIcon/MaskIcon'
import { cx } from '../../../lib/cx'
import s from './PageParts.module.css'

/* Building blocks of the cabinet's inner pages (Sənədlərim, Məşğulluq). */

/** `small`: heading-2, for the titles inside form cards. */
export function PageTitle({ id, small, children }: { id: string; small?: boolean; children: ReactNode }) {
  return (
    <h2 id={id} className={cx(s.heading, small && s.small)}>
      {children}
    </h2>
  )
}

/**
 * Top of a first-level page without the greeting panel (Figma: Xidmətlər, Sənədlərim, Ödənişlər, Bildirişlər):
 * title-2, its actions on the right, the plain search 20 below; 32 to the content.
 * `compact`: title-3 in a 40px row, as in the newer `kabinet / səhifə başlığı` (Ödənişlər).
 */
export function PageIntro({ title, actions, compact, children }: { title: string; actions?: ReactNode; compact?: boolean; children?: ReactNode }) {
  return (
    <div className={cx(s.intro, compact && s.compact)}>
      <header className={s.introHeader}>
        <h1 className={s.introTitle}>{title}</h1>
        {actions}
      </header>
      {children}
    </div>
  )
}

/** White card; with a title it becomes a named section. Kit list items inside bring their own 16px padding. `small`: the title in heading-2. */
export function Card({ id, title, action, small, children }: { children?: ReactNode; small?: boolean } & ({ id: string; title: string; action?: ReactNode } | { id?: never; title?: never; action?: never })) {
  if (!title) return <div className={s.card}>{children}</div>
  return (
    <section aria-labelledby={id} className={s.card}>
      <div className={s.cardHeader}>
        <PageTitle id={id} small={small}>{title}</PageTitle>
        {action}
      </div>
      {children}
    </section>
  )
}

/**
 * Breadcrumb, then the back button (to the level above), the page title with its status and main action.
 * `loose`: 32 to the content instead of 24 (Figma Məşğulluq, İş yeri, Şablonlar).
 */
export function PageHeader({ links, title, status, action, loose }: { links: { label: string; href: string }[]; title: string; status?: ReactNode; action?: ReactNode; loose?: boolean }) {
  const parent = links[links.length - 1]
  return (
    <header className={cx(s.pageHeader, loose && s.loose)}>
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

/**
 * Figma `kabinet / səhifə başlığı` (715:6534), levels 2 and 3: breadcrumb, then title-3 with an optional line under it.
 * It starts with the back button, or with `mark` (a 48px icon or logo) in its place. `aside` (a stepper) stands at the right end of the title row, under it on phones. Used by Ödənişlər so far.
 */
export function PageHead({ links, title, subtitle, mark, aside, large }: { /** title-2, for a category page (Məşğulluq); 32 to the content instead of 24. */ large?: boolean; links: { label: string; href: string }[]; title: string; subtitle?: string; mark?: ReactNode; aside?: ReactNode }) {
  const parent = links[links.length - 1]
  return (
    <header className={cx(s.head, large && s.large)}>
      <Breadcrumb links={links} current={title} />
      <div className={s.headRow}>
        {mark ?? <IconButton icon={arrowLeft} label={`Geri: ${parent.label}`} href={parent.href} className={s.back} />}
        <div className={s.headText}>
          <h1 className={s.headTitle}>{title}</h1>
          {subtitle && <p className={s.headSubtitle}>{subtitle}</p>}
        </div>
        {aside && <div className={s.headAside}>{aside}</div>}
      </div>
    </header>
  )
}

/** "Müddəti bitmiş" — closed until asked for. `inside`: the last row of the card that holds the current ones (Məşğulluq). */
export function ExpiredCard({ count, inside, children }: { count: number; inside?: boolean; children: ReactNode }) {
  const [open, setOpen] = useState(false)
  const toggle = (
    <button type="button" aria-expanded={open} aria-controls="muddeti-bitmis-siyahi" className={s.toggle} onClick={() => setOpen(!open)}>
      {open ? 'Gizlət' : `Hamısı (${count})`}
      <MaskIcon src={chevronDown} size={20} className={cx(s.toggleIcon, open && s.toggleOpen)} />
    </button>
  )
  const list = (
    <div id="muddeti-bitmis-siyahi" hidden={!open}>
      {children}
    </div>
  )
  if (inside) {
    return (
      <div className={s.expired}>
        <div className={s.cardHeader}>
          <h3 className={s.expiredTitle}>Müddəti bitmiş</h3>
          {toggle}
        </div>
        {list}
      </div>
    )
  }
  return (
    <Card id="muddeti-bitmis" title="Müddəti bitmiş" action={toggle}>
      {list}
    </Card>
  )
}

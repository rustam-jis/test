import type { ReactNode } from 'react'
import logOut from '../../../assets/cabinet/icons/log-out.svg'
import squarePen from '../../../assets/icons/square-pen.svg'
import { Button } from '../../../components/Button/Button'
import { IconButton } from '../../../components/IconButton/IconButton'
import { cabinetBase } from '../../../lib/cabinetPath'
import { govAiHref } from '../../../data/govAi'
import s from './GovAi.module.css'

/** Top row of the GovAI pages: mark and title, then the page's own button, "Yeni söhbət" and the way back to the cabinet. */
export function GovAiHeader({ mark, title, children }: { mark: ReactNode; title: string; children?: ReactNode }) {
  return (
    <header className={s.header}>
      {mark}
      <h1 className={s.title}>{title}</h1>
      {children}
      <IconButton icon={squarePen} label="Yeni söhbət" href={govAiHref} />
      <Button href={cabinetBase} variant="secondary" iconLeft={logOut} aria-label="GovAI-dan çıx">
        <span className={s.exitName}>GovAI-dan </span>çıx
      </Button>
    </header>
  )
}

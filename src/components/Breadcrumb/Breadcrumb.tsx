import chevronRight from '../../assets/cabinet/icons/chevron-right-16.svg'
import { MaskIcon } from '../MaskIcon/MaskIcon'
import s from './Breadcrumb.module.css'

/** Kit `breadcrumb` — links to the levels above, then the current page. */
export function Breadcrumb({ links, current }: { links: { label: string; href: string }[]; current: string }) {
  return (
    <nav aria-label="Səhifənin yeri">
      <ol className={s.list}>
        {links.map((link) => (
          <li key={link.href} className={s.level}>
            <a href={link.href} className={s.link}>
              {link.label}
            </a>
            <MaskIcon src={chevronRight} size={16} className={s.separator} />
          </li>
        ))}
        <li aria-current="page" className={s.current}>
          {current}
        </li>
      </ol>
    </nav>
  )
}

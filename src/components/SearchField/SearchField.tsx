import searchIcon from '../../assets/icons/search.svg'
import closeIcon from '../../assets/icons/x.svg'
import { cx } from '../../lib/cx'
import { MaskIcon } from '../MaskIcon/MaskIcon'
import s from './SearchField.module.css'

type SearchFieldProps = {
  value: string
  onChange: (value: string) => void
  placeholder: string
  /** Accessible name of the field. */
  label: string
  className?: string
}

/** Kit `search` (plain, 48, pill): filters the list on the page as you type; the cross clears it. White on the gray page. */
export function SearchField({ value, onChange, placeholder, label, className }: SearchFieldProps) {
  return (
    <div role="search" className={cx(s.field, className)}>
      <MaskIcon src={searchIcon} size={20} className={s.icon} />
      <input
        type="search"
        aria-label={label}
        className={s.input}
        value={value}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Escape') onChange('')
        }}
      />
      {value && (
        <button type="button" aria-label="Axtarışı təmizlə" className={s.clear} onClick={() => onChange('')}>
          <MaskIcon src={closeIcon} size={16} />
        </button>
      )}
    </div>
  )
}

/** Case- and dotted-İ-insensitive match of the query against any of the texts. */
export function matches(query: string, ...texts: Array<string | undefined>) {
  const q = query.trim().toLocaleLowerCase('az')
  return !q || texts.some((text) => text?.toLocaleLowerCase('az').includes(q))
}

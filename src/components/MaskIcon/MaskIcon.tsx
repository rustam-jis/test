import type { CSSProperties } from 'react'

type MaskIconProps = {
  src: string
  /** Rendered size — equals the SVG root width/height. */
  size: number
  className?: string
}

/** Paints an SVG in `currentColor` (used where the Figma instance recolours a kit icon). */
export function MaskIcon({ src, size, className }: MaskIconProps) {
  const style = { width: size, height: size, '--icon': `url("${src}")` } as CSSProperties
  return <span aria-hidden="true" className={className ? `mask-icon ${className}` : 'mask-icon'} style={style} />
}

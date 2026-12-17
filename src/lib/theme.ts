import { useSyncExternalStore } from 'react'

export type Theme = 'light' | 'dark'

/**
 * The theme switch lives in the Kabinet sidebar (Figma 364:52893). It is hidden in the public
 * site header for now — set to `true` to show it there too. A choice made in the Kabinet is
 * remembered and applies to every page; without one, the site follows the OS setting.
 */
export const HEADER_THEME_TOGGLE_ENABLED = false

/** Same key as the inline script in index.html, which applies the theme before first paint. */
const STORAGE_KEY = 'mygov-theme'
const systemDark = window.matchMedia('(prefers-color-scheme: dark)')
const listeners = new Set<() => void>()

function storedTheme(): Theme | null {
  try {
    const value = localStorage.getItem(STORAGE_KEY)
    return value === 'light' || value === 'dark' ? value : null
  } catch {
    return null
  }
}

function apply(theme: Theme) {
  document.documentElement.dataset.theme = theme
  listeners.forEach((notify) => notify())
}

/** Sets and remembers the user's choice. */
export function setTheme(theme: Theme) {
  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    /* storage unavailable (private mode) — the choice lasts for this page only */
  }
  apply(theme)
}

// Until the user picks a theme, follow the operating system setting live.
systemDark.addEventListener('change', (event) => {
  if (!storedTheme()) apply(event.matches ? 'dark' : 'light')
})

function getSnapshot(): Theme {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
}

function subscribe(onChange: () => void) {
  listeners.add(onChange)
  return () => {
    listeners.delete(onChange)
  }
}

export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, getSnapshot, () => 'light')
}

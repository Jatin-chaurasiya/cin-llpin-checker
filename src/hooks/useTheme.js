import { useSyncExternalStore } from 'react'

const STORAGE_KEY = 'theme'
const THEME_EVENT = 'theme-change'

const mediaQuery = window.matchMedia(
  '(prefers-color-scheme: dark)',
)

let manualTheme = null

function getStoredTheme() {
  try {
    const theme = localStorage.getItem(STORAGE_KEY)

    return theme === 'light' || theme === 'dark'
      ? theme
      : null
  } catch {
    return manualTheme
  }
}

function getTheme() {
  return document.documentElement.classList.contains('dark')
    ? 'dark'
    : 'light'
}

function applyTheme(theme) {
  document.documentElement.classList.toggle(
    'dark',
    theme === 'dark',
  )
}

function setTheme(theme) {
  if (theme !== 'light' && theme !== 'dark') return

  manualTheme = theme

  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    // Keep the selected theme for the current session.
  }

  applyTheme(theme)

  window.dispatchEvent(new Event(THEME_EVENT))
}

function toggleTheme() {
  setTheme(getTheme() === 'dark' ? 'light' : 'dark')
}

function subscribe(callback) {
  function handleSystemChange(event) {
    if (manualTheme || getStoredTheme()) return

    applyTheme(event.matches ? 'dark' : 'light')
    callback()
  }

  function handleStorageChange(event) {
    if (event.key !== STORAGE_KEY && event.key !== null) return

    manualTheme = null

    const theme =
      getStoredTheme() ??
      (mediaQuery.matches ? 'dark' : 'light')

    applyTheme(theme)
    callback()
  }

  window.addEventListener(THEME_EVENT, callback)
  window.addEventListener('storage', handleStorageChange)
  mediaQuery.addEventListener('change', handleSystemChange)

  return () => {
    window.removeEventListener(THEME_EVENT, callback)
    window.removeEventListener('storage', handleStorageChange)
    mediaQuery.removeEventListener('change', handleSystemChange)
  }
}

export function useTheme() {
  const theme = useSyncExternalStore(subscribe, getTheme)

  return {
    theme,
    isDark: theme === 'dark',
    setTheme,
    toggleTheme,
  }
}
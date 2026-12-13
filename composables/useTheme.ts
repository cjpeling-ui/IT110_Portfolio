// Composable for managing Light and Dark mode with localStorage persistence
export type ThemeMode = 'light' | 'dark'

const STORAGE_KEY = 'portfolio-theme'

export function useTheme() {
  const theme = useState<ThemeMode>('theme', () => 'light')

  function applyTheme(next: ThemeMode) {
    theme.value = next
    if (import.meta.client) {
      document.documentElement.setAttribute('data-theme', next)
      localStorage.setItem(STORAGE_KEY, next)
    }
  }

  function initTheme() {
    if (!import.meta.client) return

    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'light' || saved === 'dark') {
      applyTheme(saved)
      return
    }

    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches
    applyTheme(prefersDark ? 'dark' : 'light')
  }

  function toggleTheme() {
    applyTheme(theme.value === 'light' ? 'dark' : 'light')
  }

  return {
    theme,
    initTheme,
    toggleTheme
  }
}

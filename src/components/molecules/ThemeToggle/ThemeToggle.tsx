import { Moon, Sun } from 'lucide-react'
import { useSyncExternalStore } from 'react'
import { getTheme, setTheme, subscribeTheme } from '../../../theme/theme.ts'
import './ThemeToggle.scss'

export function ThemeToggle() {
  const theme = useSyncExternalStore(subscribeTheme, getTheme)
  const next = theme === 'dark' ? 'light' : 'dark'
  const Icon = theme === 'dark' ? Sun : Moon

  return (
    <button type="button" className="theme-toggle" aria-label={`Switch to ${next} theme`} onClick={() => setTheme(next)}>
      <Icon className="theme-toggle__icon" aria-hidden="true" />
    </button>
  )
}

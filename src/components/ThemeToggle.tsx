'use client'
import { Moon, Sun } from 'lucide-react'
import posthog from 'posthog-js'
import { useTheme } from './ThemeProvider'

export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const label = theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'

  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={() => {
        toggleTheme()
        posthog.capture('theme_toggled', { theme: theme === 'dark' ? 'light' : 'dark' })
      }}
      className="grid h-10 w-10 shrink-0 place-items-center rounded-base border border-rule2 bg-sheet text-ink hover:border-ink"
    >
      {theme === 'dark' ? <Sun className="h-4 w-4" aria-hidden="true" /> : <Moon className="h-4 w-4" aria-hidden="true" />}
    </button>
  )
}

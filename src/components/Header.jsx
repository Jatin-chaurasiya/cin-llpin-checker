import { FileCheck2, Sun, Moon } from 'lucide-react'
import { useTheme } from '../hooks/useTheme'

export default function Header() {
  const { theme, toggleTheme } = useTheme()

  const isDark = theme === 'dark'

  return (
    <header
      className="border-b border-slate-200 bg-white
        dark:border-slate-700 dark:bg-slate-800"
    >
      <div className="page-container flex h-17 items-center justify-between">
        <a href="#checker" className="flex items-center gap-2.5">
          <div
            className="flex size-10 items-center justify-center
              rounded-xl bg-teal-700"
          >
            <FileCheck2
              size={23}
              className="text-white"
              aria-hidden="true"
            />
          </div>

          <span className="text-lg font-bold tracking-tight text-heading">
            CIN<span className="text-primary">Checker</span>
          </span>
        </a>

        <nav
          aria-label="Main navigation"
          className="flex items-center gap-3 text-sm font-medium
            text-muted sm:gap-6"
        >
          <a
            href="#how-to-use"
            className="hidden transition-colors hover:text-primary
              min-[380px]:block"
          >
            How to Use
          </a>

          <a
            href="#about"
            className="hidden transition-colors hover:text-primary
              sm:block"
          >
            About
          </a>

          {/* Theme toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            title={`Switch to ${isDark ? 'light' : 'dark'} mode`}
            className="inline-flex size-10 shrink-0 items-center
              justify-center rounded-xl border border-slate-200
              bg-slate-50 text-slate-700
              transition-colors duration-200
              motion-reduce:transition-none
              hover:border-teal-300 hover:bg-teal-50
              hover:text-teal-700
              dark:border-slate-600 dark:bg-slate-900
              dark:text-amber-300 dark:hover:border-slate-500
              dark:hover:bg-slate-700"
          >
            {isDark ? (
              <Sun size={20} aria-hidden="true" />
            ) : (
              <Moon size={20} aria-hidden="true" />
            )}
          </button>
        </nav>
      </div>
    </header>
  )
}
import { FileCheck2 } from 'lucide-react'

export default function Footer() {
  return (
    <footer
      className="mt-12 border-t border-slate-200 bg-white
        dark:border-slate-700 dark:bg-slate-800"
    >
      <div
        className="page-container flex flex-col items-center
          justify-between gap-3 py-6 sm:flex-row"
      >
        <div className="flex items-center gap-2">
          <FileCheck2
            size={19}
            className="text-primary"
            aria-hidden="true"
          />

          <span className="text-sm font-semibold text-heading">
            CINChecker
          </span>
        </div>

        <p
          className="text-center text-xs text-slate-500
            dark:text-slate-400 sm:text-sm"
        >
          Format validation only · No data sent to a server
        </p>
      </div>
    </footer>
  )
}
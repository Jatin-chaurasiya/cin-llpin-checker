import {
  Files,
  CircleCheck,
  CircleX,
  TriangleAlert,
} from 'lucide-react'

const summaryItems = [
  {
    key: 'total',
    label: 'Total Checked',
    icon: Files,
    iconStyle:
      'bg-blue-50 text-blue-700 dark:bg-blue-950 dark:text-blue-300',
  },
  {
    key: 'valid',
    label: 'Valid',
    icon: CircleCheck,
    iconStyle:
      'bg-green-50 text-green-700 dark:bg-green-950 dark:text-green-300',
  },
  {
    key: 'invalid',
    label: 'Invalid',
    icon: CircleX,
    iconStyle:
      'bg-red-50 text-red-600 dark:bg-red-950 dark:text-red-300',
  },
  {
    key: 'warnings',
    label: 'Warnings',
    icon: TriangleAlert,
    iconStyle:
      'bg-amber-50 text-amber-700 dark:bg-amber-950 dark:text-amber-300',
  },
]

export default function ResultSummary({ summary }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      {summaryItems.map(({ key, label, icon: Icon, iconStyle }) => (
        <div
          key={key}
          className="card flex items-center gap-3 p-4 sm:p-5"
        >
          <div
            className={`flex size-10 shrink-0 items-center
              justify-center rounded-xl sm:size-12 ${iconStyle}`}
          >
            <Icon size={22} aria-hidden="true" />
          </div>

          <div className="min-w-0">
            <p className="text-xs font-medium text-muted sm:text-sm">
              {label}
            </p>

            <p className="mt-0.5 break-all text-2xl font-bold text-heading">
              {summary[key].toLocaleString('en-IN')}
            </p>
          </div>
        </div>
      ))}
    </div>
  )
}
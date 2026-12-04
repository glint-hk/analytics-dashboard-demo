import { TrendingUp, AlertTriangle, Info } from 'lucide-react'

// Status colours are reserved for state and always ship with an icon + label.
const config = {
  positive: { label: 'Signal', tone: 'text-emerald-700 dark:text-emerald-400', bar: 'bg-emerald-500', Icon: TrendingUp },
  warning: { label: 'Watch', tone: 'text-amber-700 dark:text-amber-400', bar: 'bg-amber-500', Icon: AlertTriangle },
  neutral: { label: 'Insight', tone: 'text-indigo-600 dark:text-indigo-400', bar: 'bg-indigo-500', Icon: Info },
}

export default function InsightCallout({ type = 'neutral', insight, detail }) {
  const { label, tone, bar, Icon } = config[type] ?? config.neutral

  return (
    <div className="relative mt-auto rounded-2xl border border-zinc-200 bg-zinc-100/70 pl-5 pr-4 py-4 overflow-hidden dark:border-zinc-800 dark:bg-zinc-950/50">
      <span className={`absolute left-0 top-4 bottom-4 w-[2px] rounded-full ${bar}`} />
      <p className={`flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.2em] mb-1.5 ${tone}`}>
        <Icon className="h-3 w-3" />
        {label}
      </p>
      <p className="text-[13.5px] font-medium text-zinc-800 leading-snug dark:text-zinc-100">{insight}</p>
      {detail && (
        <p className="mt-1.5 text-xs text-zinc-500 leading-relaxed dark:text-zinc-400">{detail}</p>
      )}
    </div>
  )
}

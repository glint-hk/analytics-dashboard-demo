import { ArrowDown } from 'lucide-react'
import InsightCallout from './InsightCallout'
import CardHeader from './CardHeader'
import { activationFunnel } from '../data/mockAnalytics'
import { useChartColors } from '../ThemeContext'

const MAX = activationFunnel[0].value

function pct(v) {
  return Math.round((v / MAX) * 100)
}

function dropOff(curr, prev) {
  return Math.round(((prev - curr) / prev) * 100)
}

const BIGGEST_LEAK = activationFunnel.reduce(
  (worst, item, i) => {
    if (i === 0 || item.stage === 'Paid') return worst
    const d = dropOff(item.value, activationFunnel[i - 1].value)
    return d > worst.drop ? { i, drop: d } : worst
  },
  { i: -1, drop: -1 },
).i

export default function ActivationFunnel() {
  const colors = useChartColors()

  return (
    <div className="flex flex-col gap-7 h-full">
      <CardHeader index="01" subtitle="All signups · last 30 days" title="Activation Funnel" />

      <div className="flex flex-col">
        {activationFunnel.map((item, i) => {
          const widthPct = pct(item.value)
          const drop = i > 0 ? dropOff(item.value, activationFunnel[i - 1].value) : null
          const leak = i === BIGGEST_LEAK

          return (
            <div key={item.stage}>
              {drop !== null && (
                <div className="flex items-center gap-3 h-6">
                  <div className="w-28 shrink-0" />
                  <span
                    className={`inline-flex items-center gap-1 font-mono text-[10px] ${
                      leak ? 'text-amber-700 dark:text-amber-400' : 'text-zinc-400 dark:text-zinc-500'
                    }`}
                  >
                    <ArrowDown className="h-2.5 w-2.5" />
                    {drop}% drop{leak && ' · biggest leak'}
                  </span>
                </div>
              )}
              <div className="flex items-center gap-3">
                <div className="w-28 shrink-0 text-right">
                  <span className="text-xs text-zinc-600 dark:text-zinc-400">{item.stage}</span>
                </div>
                <div className="flex-1 h-7 rounded-md relative overflow-hidden" style={{ background: colors.track }}>
                  <div
                    className="h-full rounded-md transition-all duration-700"
                    style={{
                      width: `${widthPct}%`,
                      background: `linear-gradient(90deg, ${colors.series[0]}cc, ${colors.series[0]})`,
                    }}
                  />
                </div>
                <div className="w-20 shrink-0 text-right font-mono tabular-nums">
                  <span className="text-sm text-zinc-900 dark:text-zinc-100">{item.value.toLocaleString()}</span>
                  <span className="ml-1.5 text-[10px] text-zinc-400 dark:text-zinc-500">{widthPct}%</span>
                </div>
              </div>
            </div>
          )
        })}
      </div>

      <InsightCallout
        type="warning"
        insight="62% of signups never reach activation — the biggest leak is at the Onboarded → Activated step, not initial signup."
        detail="Focus on in-app onboarding quality before investing in more top-of-funnel acquisition."
      />
    </div>
  )
}

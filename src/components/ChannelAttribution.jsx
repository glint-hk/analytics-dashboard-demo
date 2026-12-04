import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { AlertTriangle } from 'lucide-react'
import InsightCallout from './InsightCallout'
import CardHeader from './CardHeader'
import ChartTooltip from './ChartTooltip'
import { channelAttribution, paidAdsCacTrend } from '../data/mockAnalytics'
import { useChartColors } from '../ThemeContext'

function CacTooltip({ active, payload, label, colors }) {
  if (!active || !payload?.length) return null
  return (
    <ChartTooltip colors={colors} title={label} rows={[{ label: 'Paid Ads CAC', value: `$${payload[0].value}`, color: colors.series[0] }]} />
  )
}

export default function ChannelAttribution() {
  const colors = useChartColors()
  const total = channelAttribution.reduce((s, c) => s + c.signups, 0)
  const ranked = [...channelAttribution].sort((a, b) => b.signups - a.signups)
  const max = ranked[0].signups
  const maxCac = Math.max(...channelAttribution.map((c) => c.cac))

  return (
    <div className="flex flex-col gap-7 h-full">
      <CardHeader index="04" subtitle={`Signup source mix · ${total.toLocaleString()} total`} title="Channel Attribution" />

      {/* Ranked channels: share of signups + CAC side by side */}
      <div>
        <div className="grid grid-cols-[7.5rem_1fr_3.5rem_3.5rem] gap-3 pb-2 mb-1 border-b border-zinc-200 dark:border-zinc-800">
          <span className="eyebrow">Channel</span>
          <span className="eyebrow">Signups</span>
          <span className="eyebrow text-right">Share</span>
          <span className="eyebrow text-right">CAC</span>
        </div>
        {ranked.map((c) => {
          const outlier = c.cac === maxCac && c.cac > 0
          return (
            <div key={c.channel} className="grid grid-cols-[7.5rem_1fr_3.5rem_3.5rem] gap-3 items-center py-2" title={`${c.channel}: ${c.signups} signups, CAC $${c.cac}`}>
              <span className="text-xs text-zinc-700 dark:text-zinc-300 truncate">{c.channel}</span>
              <div className="h-2 rounded-full overflow-hidden" style={{ background: colors.track }}>
                <div className="h-full rounded-full" style={{ width: `${(c.signups / max) * 100}%`, background: colors.series[0] }} />
              </div>
              <span className="text-right font-mono text-xs tabular-nums text-zinc-900 dark:text-zinc-100">
                {Math.round((c.signups / total) * 100)}%
              </span>
              <span
                className={`text-right font-mono text-xs tabular-nums inline-flex items-center justify-end gap-1 ${
                  outlier ? 'text-amber-700 dark:text-amber-400' : 'text-zinc-500'
                }`}
              >
                {outlier && <AlertTriangle className="h-3 w-3" aria-label="Highest CAC" />}
                {c.cac > 0 ? `$${c.cac}` : '—'}
              </span>
            </div>
          )
        })}
      </div>

      {/* Paid Ads CAC trend mini chart */}
      <div>
        <p className="eyebrow mb-2">Paid Ads CAC · 6-month trend</p>
        <ResponsiveContainer width="100%" height={86}>
          <LineChart data={paidAdsCacTrend} margin={{ top: 6, right: 8, left: -24, bottom: 0 }}>
            <CartesianGrid stroke={colors.grid} vertical={false} />
            <XAxis dataKey="month" tick={{ fill: colors.axisText, fontSize: 10, fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} />
            <YAxis tickFormatter={(v) => `$${v}`} tick={{ fill: colors.axisText, fontSize: 10, fontFamily: 'JetBrains Mono' }} axisLine={false} tickLine={false} />
            <Tooltip content={<CacTooltip colors={colors} />} cursor={{ stroke: colors.baseline }} />
            <Line
              type="monotone"
              dataKey="cac"
              stroke={colors.series[0]}
              strokeWidth={2}
              dot={{ fill: colors.series[0], r: 4, stroke: colors.surface, strokeWidth: 2 }}
              activeDot={{ r: 6, stroke: colors.surface, strokeWidth: 2 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      <InsightCallout
        type="warning"
        insight="Organic and referral now outperform paid acquisition — Paid Ads CAC has risen over 40% in the past two months."
        detail="At $78 CAC vs. near-zero for organic, rebalancing spend toward content and referral programs could meaningfully improve blended CAC."
      />
    </div>
  )
}

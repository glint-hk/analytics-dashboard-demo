import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
  ResponsiveContainer,
} from 'recharts'
import InsightCallout from './InsightCallout'
import CardHeader from './CardHeader'
import ChartTooltip from './ChartTooltip'
import { mrrGrowth } from '../data/mockAnalytics'
import { useChartColors } from '../ThemeContext'

function fmt(v) {
  const sign = v < 0 ? '−' : ''
  const a = Math.abs(v)
  if (a >= 1000) return `${sign}$${(a / 1000).toFixed(a % 1000 === 0 ? 0 : 1)}k`
  return `${sign}$${a}`
}

const SERIES = [
  { key: 'newMrr', name: 'New MRR' },
  { key: 'expansionMrr', name: 'Expansion MRR' },
  { key: 'churnedMrr', name: 'Churned MRR' },
]

function CustomTooltip({ active, payload, label, colors }) {
  if (!active || !payload?.length) return null
  return (
    <ChartTooltip
      colors={colors}
      title={label}
      rows={payload.map((p) => ({ label: p.name, value: fmt(p.value), color: p.color }))}
    />
  )
}

export default function RevenueGrowth() {
  const colors = useChartColors()

  return (
    <div className="flex flex-col gap-7 h-full">
      <CardHeader index="03" subtitle="New + Expansion − Churn · 6 months" title="MRR Growth" />

      <div>
        <div className="flex flex-wrap gap-x-5 gap-y-1.5 mb-3">
          {SERIES.map((s, i) => (
            <span key={s.key} className="inline-flex items-center gap-2 text-xs text-zinc-600 dark:text-zinc-400">
              <span className="w-2.5 h-2.5 rounded-sm" style={{ background: colors.series[i] }} />
              {s.name}
            </span>
          ))}
        </div>
        <ResponsiveContainer width="100%" height={222}>
          <BarChart data={mrrGrowth} margin={{ top: 8, right: 8, left: -14, bottom: 0 }} stackOffset="sign" barSize={26}>
            <CartesianGrid stroke={colors.grid} vertical={false} />
            <XAxis
              dataKey="month"
              tick={{ fill: colors.axisText, fontSize: 11, fontFamily: 'JetBrains Mono' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              domain={[-2500, 20000]}
              ticks={[0, 5000, 10000, 15000, 20000]}
              tickFormatter={fmt}
              tick={{ fill: colors.axisText, fontSize: 11, fontFamily: 'JetBrains Mono' }}
              axisLine={false}
              tickLine={false}
            />
            <ReferenceLine y={0} stroke={colors.baseline} />
            <Tooltip content={<CustomTooltip colors={colors} />} cursor={{ fill: colors.cursor }} />
            {SERIES.map((s, i) => (
              <Bar
                key={s.key}
                dataKey={s.key}
                name={s.name}
                stackId="mrr"
                fill={colors.series[i]}
                stroke={colors.surface}
                strokeWidth={2}
                radius={s.key === 'expansionMrr' ? [4, 4, 0, 0] : s.key === 'churnedMrr' ? [0, 0, 4, 4] : 0}
              />
            ))}
          </BarChart>
        </ResponsiveContainer>
      </div>

      <InsightCallout
        type="neutral"
        insight="Growth is steady but increasingly driven by expansion revenue rather than new logos — worth revisiting acquisition spend allocation."
        detail="Expansion MRR grew from 5% to 29% of gross adds over the period — a strong signal of product-led growth potential."
      />
    </div>
  )
}

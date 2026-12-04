import {
  AreaChart,
  Area,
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
import { retentionCurve } from '../data/mockAnalytics'
import { useChartColors } from '../ThemeContext'

function CustomTooltip({ active, payload, label, colors }) {
  if (!active || !payload?.length) return null
  return (
    <ChartTooltip
      colors={colors}
      title={`Week ${label}`}
      rows={[{ label: 'Retained', value: `${payload[0].value}%`, color: colors.series[0] }]}
    />
  )
}

export default function RetentionCurve() {
  const colors = useChartColors()
  const gold = colors.series[0]

  return (
    <div className="flex flex-col gap-7 h-full">
      <CardHeader index="02" subtitle="Weekly cohort · % still active" title="Retention Curve" />

      <ResponsiveContainer width="100%" height={230}>
        <AreaChart data={retentionCurve} margin={{ top: 16, right: 8, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="retFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={gold} stopOpacity={0.28} />
              <stop offset="100%" stopColor={gold} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid stroke={colors.grid} vertical={false} />
          <XAxis
            dataKey="week"
            tickFormatter={(v) => `W${v}`}
            tick={{ fill: colors.axisText, fontSize: 11, fontFamily: 'JetBrains Mono' }}
            axisLine={{ stroke: colors.baseline }}
            tickLine={false}
          />
          <YAxis
            domain={[0, 100]}
            tickFormatter={(v) => `${v}%`}
            tick={{ fill: colors.axisText, fontSize: 11, fontFamily: 'JetBrains Mono' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip content={<CustomTooltip colors={colors} />} cursor={{ stroke: colors.baseline, strokeWidth: 1 }} />
          <ReferenceLine
            x={3}
            stroke={colors.inkSecondary}
            strokeDasharray="3 4"
            strokeWidth={1}
            label={{
              value: 'Week-3 cliff',
              position: 'insideTopRight',
              fill: colors.inkSecondary,
              fontSize: 10,
              fontFamily: 'JetBrains Mono',
            }}
          />
          <Area
            type="monotone"
            dataKey="retention"
            stroke={gold}
            strokeWidth={2}
            fill="url(#retFill)"
            dot={{ fill: gold, r: 4, stroke: colors.surface, strokeWidth: 2 }}
            activeDot={{ fill: gold, r: 6, stroke: colors.surface, strokeWidth: 2 }}
          />
        </AreaChart>
      </ResponsiveContainer>

      <InsightCallout
        type="warning"
        insight="Week 1 retention is healthy at 68%, but the cliff at week 3 suggests onboarding fatigue rather than product-market mismatch."
        detail="Users are making it past initial setup but disengaging before habitual use forms — a common signal for missing 'aha moment' timing."
      />
    </div>
  )
}

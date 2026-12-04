// Shared tooltip: text stays in ink tokens; a swatch beside each row carries series identity.
export default function ChartTooltip({ colors, title, rows }) {
  return (
    <div
      className="rounded-xl px-3.5 py-2.5 text-xs min-w-[150px]"
      style={{
        background: colors.tooltipBg,
        border: `1px solid ${colors.tooltipBorder}`,
        boxShadow: '0 18px 40px -16px rgba(0,0,0,0.45)',
      }}
    >
      {title && (
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] mb-1.5" style={{ color: colors.inkSecondary }}>
          {title}
        </p>
      )}
      {rows.map((r) => (
        <div key={r.label} className="flex items-center justify-between gap-4 py-0.5">
          <span className="flex items-center gap-2" style={{ color: colors.inkSecondary }}>
            {r.color && <span className="w-2 h-2 rounded-sm" style={{ background: r.color }} />}
            {r.label}
          </span>
          <span className="font-mono tabular-nums font-medium" style={{ color: colors.ink }}>{r.value}</span>
        </div>
      ))}
    </div>
  )
}

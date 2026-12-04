import { Sun, Moon, ArrowUpRight } from 'lucide-react'
import { useTheme } from './ThemeContext'
import ActivationFunnel from './components/ActivationFunnel'
import RetentionCurve from './components/RetentionCurve'
import RevenueGrowth from './components/RevenueGrowth'
import ChannelAttribution from './components/ChannelAttribution'
import { activationFunnel, retentionCurve, mrrTotals, channelAttribution, paidAdsCacTrend } from './data/mockAnalytics'

// Headline KPIs, all derived from the same fictional dataset the charts use.
const mrrNow = mrrTotals.at(-1)
const mrrPrev = mrrTotals.at(-2)
const signups = activationFunnel[0].value
const activated = activationFunnel.find((s) => s.stage === 'Activated').value
const totalSignups = channelAttribution.reduce((s, c) => s + c.signups, 0)
const blendedCac = channelAttribution.reduce((s, c) => s + c.signups * c.cac, 0) / totalSignups

const KPIS = [
  { label: 'MRR · June', value: `$${(mrrNow / 1000).toFixed(1)}k`, note: `+${Math.round(((mrrNow - mrrPrev) / mrrPrev) * 100)}% month over month` },
  { label: 'Activation rate', value: `${Math.round((activated / signups) * 100)}%`, note: `${activated} of ${signups.toLocaleString()} signups` },
  { label: 'Week-8 retention', value: `${retentionCurve.at(-1).retention}%`, note: `from ${retentionCurve[1].retention}% in week 1` },
  { label: 'Blended CAC', value: `$${Math.round(blendedCac)}`, note: `Paid Ads alone at $${paidAdsCacTrend.at(-1).cac}` },
]

function Card({ children, delay = 0 }) {
  return (
    <div className="card p-7 sm:p-8 flex flex-col animate-rise" style={{ animationDelay: `${delay}ms` }}>
      <div className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent dark:via-indigo-400/25" />
      {children}
    </div>
  )
}

export default function App() {
  const { isDark, toggle } = useTheme()

  return (
    <div className="min-h-screen font-sans">
      {/* Top bar */}
      <div className="border-b border-zinc-200/80 bg-zinc-100/70 backdrop-blur-xl sticky top-0 z-10 dark:border-zinc-800/80 dark:bg-zinc-950/60">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-14 flex items-center justify-between">
          <span className="eyebrow">
            <span className="text-indigo-600 dark:text-indigo-400">●</span>
            <span className="ml-2">Sample Data Audit Deliverable</span>
          </span>
          <button
            onClick={toggle}
            className="rounded-full border border-zinc-300 bg-[#FFFDF8] p-2 text-zinc-500 hover:text-zinc-900 hover:border-indigo-500/50 transition-colors dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:text-indigo-300 dark:hover:border-indigo-400/40"
            aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </div>

      <main className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
        {/* Hero header */}
        <div className="mb-12 sm:mb-14 grid lg:grid-cols-[1fr_auto] gap-8 items-end">
          <div>
            <p className="eyebrow mb-5">Data &amp; Growth Audit · Q2 snapshot</p>
            <h1 className="font-display text-5xl sm:text-7xl leading-[0.92] tracking-[-0.015em] text-zinc-900 dark:text-zinc-50">
              Founder Analytics <em className="text-gold">Dashboard</em>
            </h1>
            <p className="mt-6 max-w-2xl text-[15px] sm:text-base text-zinc-600 leading-relaxed dark:text-zinc-400">
              A sample of the kind of data story I build for early-stage startups during a{' '}
              <span className="text-zinc-900 font-medium dark:text-zinc-100">Data &amp; Growth Audit</span> engagement.
              All data shown is fictional, generated to demonstrate structure and insight format.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 items-center lg:justify-end">
            <a
              href="https://hrishikeshkumar.me"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-zinc-300 px-4 py-2 text-xs font-medium text-zinc-700 hover:border-indigo-500/50 hover:text-indigo-700 transition-colors dark:border-zinc-800 dark:text-zinc-300 dark:hover:text-indigo-300 dark:hover:border-indigo-400/40"
            >
              Back to portfolio
            </a>
            <a
              href="mailto:hrishikeshkumar.me"
              className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold text-zinc-950 bg-gradient-to-b from-indigo-200 to-indigo-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.5),0_10px_24px_-12px_rgba(214,182,112,0.7)] hover:brightness-105 transition"
            >
              Book a real audit <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* KPI strip */}
        <div className="card grid grid-cols-2 lg:grid-cols-4 mb-6 animate-rise overflow-hidden">
          {KPIS.map((k, i) => (
            <div
              key={k.label}
              className={`p-6 sm:p-7 ${i % 2 === 1 ? 'border-l' : ''} ${i >= 2 ? 'border-t lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l' : ''} border-zinc-200 dark:border-zinc-800`}
            >
              <p className="eyebrow mb-3">{k.label}</p>
              <p className="font-display text-5xl leading-none text-zinc-900 dark:text-zinc-50">{k.value}</p>
              <p className="mt-3 text-xs text-zinc-500">{k.note}</p>
            </div>
          ))}
        </div>

        {/* 2×2 dashboard grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card delay={60}>
            <ActivationFunnel />
          </Card>
          <Card delay={120}>
            <RetentionCurve />
          </Card>
          <Card delay={180}>
            <RevenueGrowth />
          </Card>
          <Card delay={240}>
            <ChannelAttribution />
          </Card>
        </div>

        {/* Context strip */}
        <div className="mt-6 card px-7 py-6 flex flex-col md:flex-row md:items-center gap-4 md:gap-8">
          <p className="font-display text-2xl leading-tight text-zinc-900 dark:text-zinc-50 shrink-0">
            What a real <em className="text-gold">engagement</em> includes
          </p>
          <p className="text-sm text-zinc-600 leading-relaxed dark:text-zinc-400">
            A 2-week deep-dive into your product analytics, marketing attribution, revenue data, and user
            behaviour — delivered as an actionable slide deck + a live dashboard like this one.
            Pricing starts at a flat project fee.{' '}
            <a
              href="https://hrishikeshkumar.me"
              target="_blank"
              rel="noreferrer"
              className="text-indigo-700 underline decoration-indigo-500/40 underline-offset-4 hover:decoration-indigo-500 transition-colors dark:text-indigo-300"
            >
              View portfolio →
            </a>
          </p>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-200 dark:border-zinc-800/80">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-zinc-500">
            Built by{' '}
            <a
              href="https://hrishikeshkumar.me"
              target="_blank"
              rel="noreferrer"
              className="text-zinc-800 hover:text-indigo-700 transition-colors dark:text-zinc-300 dark:hover:text-indigo-300"
            >
              Hrishikesh Kumar
            </a>{' '}
            · All data is fictional
          </p>
          <a
            href="https://hrishikeshkumar.me"
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 eyebrow hover:text-indigo-600 dark:hover:text-indigo-300 transition-colors"
          >
            View more work <ArrowUpRight className="h-3 w-3" />
          </a>
        </div>
      </footer>
    </div>
  )
}

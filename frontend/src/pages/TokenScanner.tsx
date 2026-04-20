import { AlertTriangle, CheckCircle2, Search } from 'lucide-react'
import { GlassCard } from '../components/common/GlassCard'

const quickFlags = [
  { label: 'Mint Privilege', status: 'Warning', value: 'Owner can still mint new supply.' },
  { label: 'Blacklist Function', status: 'Safe', value: 'No blacklist control function found.' },
  { label: 'Sell Tax Flexibility', status: 'Danger', value: 'Tax can be updated up to 25%.' },
]

function flagClass(status: string) {
  if (status === 'Safe') {
    return 'pill-safe'
  }

  if (status === 'Warning') {
    return 'pill-warning'
  }

  return 'pill-danger'
}

export function TokenScanner() {
  return (
    <div className="space-y-5">
      <GlassCard title="Token Scanner" subtitle="Analyze a token contract in under 5 seconds">
        <div className="flex flex-col gap-3 sm:flex-row">
          <label className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              placeholder="Paste contract address"
              className="h-12 w-full rounded-2xl border border-white/60 bg-white/85 pl-10 pr-3 text-sm text-slate-700 outline-none transition-all focus:border-indigo-300 focus:ring-2 focus:ring-indigo-100"
            />
          </label>
          <button className="h-12 rounded-2xl bg-indigo-600 px-5 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(91,95,239,0.28)] transition-colors hover:bg-indigo-500">
            Run Analysis
          </button>
        </div>
      </GlassCard>

      <div className="grid gap-5 lg:grid-cols-12">
        <GlassCard className="lg:col-span-4" title="Result Snapshot">
          <div className="space-y-3">
            <div className="rounded-2xl bg-emerald-50 p-3">
              <p className="text-xs font-semibold uppercase tracking-[0.08em] text-emerald-700">
                Safety Score
              </p>
              <p className="mt-2 font-display text-4xl font-semibold text-slate-900">73</p>
            </div>
            <div className="rounded-2xl bg-white/80 p-3 text-sm text-slate-600">
              Chain: Solana
              <br />
              Scan timestamp: 20 Apr 2026 09:30 UTC
            </div>
          </div>
        </GlassCard>

        <GlassCard className="lg:col-span-8" title="Contract Flags">
          <div className="space-y-3">
            {quickFlags.map((flag) => (
              <div key={flag.label} className="rounded-2xl border border-white/60 bg-white/75 p-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="font-semibold text-slate-800">{flag.label}</p>
                    <p className="mt-1 text-sm text-slate-500">{flag.value}</p>
                  </div>
                  <span className={flagClass(flag.status)}>{flag.status}</span>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      <GlassCard title="Interpretation" subtitle="Quick guidance before entering a position">
        <div className="grid gap-3 md:grid-cols-2">
          <div className="rounded-2xl bg-emerald-50 p-4 text-sm text-emerald-800">
            <div className="mb-2 flex items-center gap-2 font-semibold">
              <CheckCircle2 className="h-4 w-4" />
              Green Signal
            </div>
            <p className="leading-relaxed">
              Liquidity lock and holder spread remain acceptable for short-term monitoring.
            </p>
          </div>
          <div className="rounded-2xl bg-rose-50 p-4 text-sm text-rose-800">
            <div className="mb-2 flex items-center gap-2 font-semibold">
              <AlertTriangle className="h-4 w-4" />
              Critical Risk
            </div>
            <p className="leading-relaxed">
              Owner-controlled tax modifier can trigger sudden sell pressure and slippage.
            </p>
          </div>
        </div>
      </GlassCard>
    </div>
  )
}

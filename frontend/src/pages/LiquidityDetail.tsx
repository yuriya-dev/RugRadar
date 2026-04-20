import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { GlassCard } from '../components/common/GlassCard'

const liquidityHistory = [
  { date: '10 Apr', value: 118000 },
  { date: '11 Apr', value: 120400 },
  { date: '12 Apr', value: 124300 },
  { date: '13 Apr', value: 119600 },
  { date: '14 Apr', value: 131200 },
  { date: '15 Apr', value: 138700 },
  { date: '16 Apr', value: 140500 },
  { date: '17 Apr', value: 136200 },
  { date: '18 Apr', value: 147900 },
]

const lockInfo = [
  { label: 'Locker Provider', value: 'Team Finance' },
  { label: 'Locked Liquidity', value: '64.8%' },
  { label: 'Burned Liquidity', value: '20.4%' },
  { label: 'Unlock Date', value: '27 Sep 2026' },
]

function formatCurrency(value: unknown): [string, string] {
  const parsed = typeof value === 'number' ? value : Number(value)
  const safeValue = Number.isFinite(parsed) ? parsed : 0

  return [`$${safeValue.toLocaleString()}`, 'Liquidity']
}

export function LiquidityDetail() {
  return (
    <div className="grid gap-5 lg:grid-cols-12">
      <GlassCard
        className="lg:col-span-8"
        title="Liquidity Timeline"
        subtitle="Historical LP depth from DexScreener snapshots"
      >
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={liquidityHistory}>
              <defs>
                <linearGradient id="liquidityFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#5B5FEF" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#5B5FEF" stopOpacity={0.03} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.25)" />
              <XAxis dataKey="date" tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
              <Tooltip
                formatter={(value) => formatCurrency(value)}
                contentStyle={{
                  borderRadius: '12px',
                  border: '1px solid rgba(255,255,255,0.65)',
                  background: 'rgba(255,255,255,0.88)',
                  backdropFilter: 'blur(14px)',
                  fontSize: '12px',
                }}
              />
              <Area type="monotone" dataKey="value" stroke="#5B5FEF" strokeWidth={2.5} fill="url(#liquidityFill)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>

      <GlassCard className="lg:col-span-4" title="Lock Metadata" subtitle="Current locker and unlock profile">
        <div className="space-y-3">
          {lockInfo.map((item) => (
            <div key={item.label} className="rounded-2xl bg-white/75 p-3">
              <p className="text-xs uppercase tracking-[0.08em] text-slate-500">{item.label}</p>
              <p className="mt-1 text-sm font-semibold text-slate-800">{item.value}</p>
            </div>
          ))}
        </div>
      </GlassCard>

      <GlassCard
        className="lg:col-span-12"
        title="Risk Guidance"
        subtitle="Interpret liquidity data before opening a position"
      >
        <div className="rounded-2xl bg-amber-50 p-4 text-sm text-amber-800">
          Even with increasing liquidity, partial creator control can still enable rug-pull through coordinated LP withdrawal.
        </div>
      </GlassCard>
    </div>
  )
}

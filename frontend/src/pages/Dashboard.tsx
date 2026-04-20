import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { GlassCard } from '../components/common/GlassCard'

type RiskLevel = 'safe' | 'warning' | 'danger'

type FlagRow = {
  flag: string
  detail: string
  level: RiskLevel
}

type WatchlistRow = {
  symbol: string
  chain: string
  score: number
  delta: number
  level: RiskLevel
}

const scoreHistory = [
  { day: '12 Apr', score: 66 },
  { day: '13 Apr', score: 69 },
  { day: '14 Apr', score: 72 },
  { day: '15 Apr', score: 70 },
  { day: '16 Apr', score: 75 },
  { day: '17 Apr', score: 77 },
  { day: '18 Apr', score: 74 },
  { day: '19 Apr', score: 78 },
]

const holderDistribution = [
  { name: 'Top 1 Wallet', value: 31.2, color: '#EF4444' },
  { name: 'Top 2-5 Wallets', value: 28.8, color: '#F59E0B' },
  { name: 'Top 6-20 Wallets', value: 20.5, color: '#5B5FEF' },
  { name: 'Retail Holders', value: 19.5, color: '#22C55E' },
]

const liquiditySignals = [
  { source: 'Locked LP', value: 64.8, color: '#22C55E' },
  { source: 'Burned LP', value: 20.4, color: '#5B5FEF' },
  { source: 'Creator Wallet', value: 14.8, color: '#EF4444' },
]

const contractFlags: FlagRow[] = [
  {
    flag: 'Mint Function',
    detail: 'Function exists but revoked ownership not detected.',
    level: 'warning',
  },
  {
    flag: 'Blacklist Capability',
    detail: 'No blacklist selector detected.',
    level: 'safe',
  },
  {
    flag: 'Tax Modifier',
    detail: 'Owner can set transfer tax up to 22%.',
    level: 'danger',
  },
  {
    flag: 'Pause Transfer',
    detail: 'No pause mechanism found.',
    level: 'safe',
  },
]

const watchlistRows: WatchlistRow[] = [
  { symbol: 'AQUA', chain: 'Solana', score: 82, delta: 3.4, level: 'safe' },
  { symbol: 'BLITZ', chain: 'Base', score: 71, delta: -2.1, level: 'warning' },
  { symbol: 'RUGX', chain: 'Ethereum', score: 38, delta: -11.5, level: 'danger' },
  { symbol: 'MINTY', chain: 'BNB', score: 67, delta: 1.2, level: 'warning' },
]

const cardEasing: [number, number, number, number] = [0.22, 1, 0.36, 1]

function cardTransition(index: number) {
  return {
    duration: 0.45,
    delay: index * 0.06,
    ease: cardEasing,
  }
}

function formatPercent(value: unknown, label: string): [string, string] {
  const parsed = typeof value === 'number' ? value : Number(value)
  const safeValue = Number.isFinite(parsed) ? parsed : 0

  return [`${safeValue.toFixed(1)}%`, label]
}

function riskLabel(level: RiskLevel) {
  if (level === 'safe') {
    return 'Relatively Safe'
  }

  if (level === 'warning') {
    return 'Medium Risk'
  }

  return 'High Risk'
}

function riskPillClass(level: RiskLevel) {
  if (level === 'safe') {
    return 'pill-safe'
  }

  if (level === 'warning') {
    return 'pill-warning'
  }

  return 'pill-danger'
}

export function Dashboard() {
  return (
    <div className="grid min-w-0 gap-5 lg:grid-cols-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={cardTransition(0)}
        className="min-w-0 lg:col-span-7"
      >
        <GlassCard
          title="Safety Score Trend"
          subtitle="7-day confidence movement based on SAW criteria"
          headerRight={<span className="pill-safe">Relatively Safe</span>}
        >
          <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
            <div>
              <p className="text-sm text-slate-500">Current score</p>
              <p className="font-display text-4xl font-semibold leading-none text-slate-800 sm:text-5xl">
                78.4
              </p>
            </div>
            <div className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700 sm:text-sm">
              <ArrowUpRight className="h-4 w-4" />
              +4.8%
            </div>
          </div>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={scoreHistory}>
                <defs>
                  <linearGradient id="scoreFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#5B5FEF" stopOpacity={0.28} />
                    <stop offset="95%" stopColor="#5B5FEF" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.24)" />
                <XAxis dataKey="day" tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis domain={[35, 95]} tick={{ fill: '#64748B', fontSize: 12 }} axisLine={false} tickLine={false} />
                <Tooltip
                  cursor={{ stroke: '#5B5FEF', strokeDasharray: '4 4' }}
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid rgba(255,255,255,0.65)',
                    background: 'rgba(255,255,255,0.88)',
                    backdropFilter: 'blur(14px)',
                    fontSize: '12px',
                  }}
                />
                <Line
                  type="monotone"
                  dataKey="score"
                  stroke="#5B5FEF"
                  strokeWidth={3}
                  dot={false}
                  activeDot={{ r: 5, strokeWidth: 2, fill: '#FFFFFF', stroke: '#5B5FEF' }}
                  fill="url(#scoreFill)"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={cardTransition(1)}
        className="min-w-0 lg:col-span-5"
      >
        <GlassCard title="Holder Distribution" subtitle="Concentration heat by wallet segments">
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="h-48">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={holderDistribution}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={55}
                    outerRadius={85}
                    paddingAngle={3}
                  >
                    {holderDistribution.map((entry) => (
                      <Cell key={entry.name} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    formatter={(value) => formatPercent(value, 'Supply')}
                    contentStyle={{
                      borderRadius: '12px',
                      border: '1px solid rgba(255,255,255,0.65)',
                      background: 'rgba(255,255,255,0.88)',
                      backdropFilter: 'blur(14px)',
                      fontSize: '12px',
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-3">
              {holderDistribution.map((segment) => (
                <div key={segment.name} className="rounded-xl bg-white/70 p-2.5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-slate-600">{segment.name}</span>
                    <span className="font-semibold text-slate-900">{segment.value}%</span>
                  </div>
                  <div className="mt-2 h-1.5 rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full"
                      style={{ width: `${segment.value}%`, backgroundColor: segment.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </GlassCard>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={cardTransition(2)}
        className="min-w-0 lg:col-span-4"
      >
        <GlassCard title="Liquidity Status" subtitle="Locked vs burned vs creator-controlled">
          <div className="h-52">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={liquiditySignals} layout="vertical" margin={{ left: 12, right: 8, top: 8, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(148, 163, 184, 0.22)" horizontal={false} />
                <XAxis type="number" domain={[0, 100]} tick={{ fill: '#64748B', fontSize: 11 }} axisLine={false} tickLine={false} />
                <YAxis dataKey="source" type="category" tick={{ fill: '#334155', fontSize: 12 }} axisLine={false} tickLine={false} width={96} />
                <Tooltip
                  formatter={(value) => formatPercent(value, 'Share')}
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid rgba(255,255,255,0.65)',
                    background: 'rgba(255,255,255,0.88)',
                    backdropFilter: 'blur(14px)',
                    fontSize: '12px',
                  }}
                />
                <Bar dataKey="value" radius={[10, 10, 10, 10]}>
                  {liquiditySignals.map((item) => (
                    <Cell key={item.source} fill={item.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 rounded-xl bg-indigo-50/80 p-3 text-sm text-indigo-800">
            Risk note: creator still controls 14.8% LP. Monitor lock-extension events.
          </div>
        </GlassCard>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={cardTransition(3)}
        className="min-w-0 lg:col-span-8"
      >
        <GlassCard title="Smart Contract Flag Report" subtitle="Automated checks from static scan rules">
          <div className="space-y-3">
            {contractFlags.map((row) => (
              <div key={row.flag} className="rounded-2xl border border-white/60 bg-white/75 p-4">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-semibold text-slate-800">{row.flag}</p>
                    <p className="mt-1 text-sm text-slate-500">{row.detail}</p>
                  </div>
                  <span className={riskPillClass(row.level)}>{riskLabel(row.level)}</span>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={cardTransition(4)}
        className="min-w-0 lg:col-span-12"
      >
        <GlassCard title="Watchlist Pulse" subtitle="Latest score movement from tracked tokens">
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] border-separate border-spacing-y-2 text-sm">
              <thead>
                <tr className="text-left text-xs uppercase tracking-[0.08em] text-slate-500">
                  <th className="px-3 py-1.5">Token</th>
                  <th className="px-3 py-1.5">Chain</th>
                  <th className="px-3 py-1.5">Safety Score</th>
                  <th className="px-3 py-1.5">24h Delta</th>
                  <th className="px-3 py-1.5">Risk Level</th>
                </tr>
              </thead>
              <tbody>
                {watchlistRows.map((token) => (
                  <tr key={token.symbol} className="rounded-2xl bg-white/75 text-slate-700">
                    <td className="rounded-l-2xl px-3 py-3 font-semibold text-slate-900">
                      {token.symbol}
                    </td>
                    <td className="px-3 py-3">{token.chain}</td>
                    <td className="px-3 py-3 font-semibold">{token.score}</td>
                    <td className="px-3 py-3">
                      <span
                        className={token.delta >= 0 ? 'inline-flex items-center gap-1 text-emerald-600' : 'inline-flex items-center gap-1 text-rose-600'}
                      >
                        {token.delta >= 0 ? (
                          <ArrowUpRight className="h-4 w-4" />
                        ) : (
                          <ArrowDownRight className="h-4 w-4" />
                        )}
                        {token.delta > 0 ? '+' : ''}
                        {token.delta.toFixed(1)}%
                      </span>
                    </td>
                    <td className="rounded-r-2xl px-3 py-3">
                      <span className={riskPillClass(token.level)}>{riskLabel(token.level)}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      </motion.div>
    </div>
  )
}

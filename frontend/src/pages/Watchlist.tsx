import { BellRing, Star } from 'lucide-react'
import { GlassCard } from '../components/common/GlassCard'

const watchlist = [
  { symbol: 'AQUA', chain: 'Solana', score: 82, alert: 'No alert' },
  { symbol: 'BLITZ', chain: 'Base', score: 71, alert: 'Tax modifier changed' },
  { symbol: 'RUGX', chain: 'Ethereum', score: 38, alert: 'Liquidity dropped 28%' },
  { symbol: 'MINTY', chain: 'BNB', score: 67, alert: 'Whale concentration rising' },
]

export function Watchlist() {
  return (
    <div className="space-y-5">
      <GlassCard
        title="Watchlist"
        subtitle="Track risk score changes and alerts for selected contracts"
        headerRight={
          <button className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-500">
            <Star className="h-3.5 w-3.5" />
            Add Token
          </button>
        }
      >
        <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
          {watchlist.map((token) => (
            <div key={token.symbol} className="rounded-2xl border border-white/60 bg-white/75 p-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="font-display text-xl font-semibold text-slate-900">{token.symbol}</p>
                  <p className="text-xs text-slate-500">{token.chain}</p>
                </div>
                <span className="rounded-full bg-indigo-100 px-2.5 py-1 text-xs font-semibold text-indigo-700">
                  {token.score}
                </span>
              </div>
              <div className="mt-4 inline-flex items-start gap-2 text-xs text-slate-600">
                <BellRing className="mt-0.5 h-3.5 w-3.5" />
                <span>{token.alert}</span>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  )
}

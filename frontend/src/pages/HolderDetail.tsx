import { GlassCard } from '../components/common/GlassCard'

const topHolders = [
  { wallet: '7zV...91q', share: 31.2, movement: '+0.3%', note: 'Exchange treasury' },
  { wallet: '9aK...tF2', share: 11.4, movement: '-0.8%', note: 'Whale wallet' },
  { wallet: '1xQ...dR8', share: 8.1, movement: '+1.1%', note: 'Early private round' },
  { wallet: 'QmP...3SL', share: 6.7, movement: '-0.2%', note: 'Market maker' },
  { wallet: 'B4N...5xA', share: 5.4, movement: '+0.0%', note: 'Community wallet' },
]

export function HolderDetail() {
  return (
    <div className="space-y-5">
      <GlassCard
        title="Holder Distribution"
        subtitle="Monitor concentration and wallet behavior over time"
      >
        <div className="rounded-2xl bg-white/75 p-4 text-sm text-slate-600">
          Red flag threshold: one wallet holding 30% or more of total supply.
        </div>
      </GlassCard>

      <GlassCard title="Top Wallets" subtitle="Largest holders from current snapshot">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[620px] border-separate border-spacing-y-2 text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-[0.08em] text-slate-500">
                <th className="px-3 py-1.5">Wallet</th>
                <th className="px-3 py-1.5">Share</th>
                <th className="px-3 py-1.5">24h Movement</th>
                <th className="px-3 py-1.5">Category</th>
              </tr>
            </thead>
            <tbody>
              {topHolders.map((row) => (
                <tr key={row.wallet} className="bg-white/75 text-slate-700">
                  <td className="rounded-l-2xl px-3 py-3 font-semibold text-slate-900">
                    {row.wallet}
                  </td>
                  <td className="px-3 py-3">{row.share.toFixed(1)}%</td>
                  <td className="px-3 py-3">{row.movement}</td>
                  <td className="rounded-r-2xl px-3 py-3">{row.note}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  )
}

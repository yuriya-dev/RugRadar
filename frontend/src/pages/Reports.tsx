import { Download, FileSpreadsheet, FileText } from 'lucide-react'
import { GlassCard } from '../components/common/GlassCard'

const reportRows = [
  { date: '20 Apr 2026', address: '9f3...deA', chain: 'Solana', score: 78, level: 'Medium Risk' },
  { date: '19 Apr 2026', address: '0x8a...4C2', chain: 'Base', score: 66, level: 'Medium Risk' },
  { date: '19 Apr 2026', address: '0x4f...f92', chain: 'Ethereum', score: 41, level: 'High Risk' },
  { date: '18 Apr 2026', address: 'B3x...2qP', chain: 'Solana', score: 84, level: 'Relatively Safe' },
]

export function Reports() {
  return (
    <div className="space-y-5">
      <GlassCard title="Reports" subtitle="Historical scans and export-ready summaries">
        <div className="flex flex-wrap gap-3">
          <button className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/60 bg-white/80 px-4 text-sm font-semibold text-slate-700 transition-colors hover:bg-white">
            <FileSpreadsheet className="h-4 w-4" />
            Export CSV
          </button>
          <button className="inline-flex h-10 items-center gap-2 rounded-xl border border-white/60 bg-white/80 px-4 text-sm font-semibold text-slate-700 transition-colors hover:bg-white">
            <FileText className="h-4 w-4" />
            Export PDF
          </button>
          <button className="inline-flex h-10 items-center gap-2 rounded-xl bg-indigo-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-indigo-500">
            <Download className="h-4 w-4" />
            Download All
          </button>
        </div>
      </GlassCard>

      <GlassCard title="Recent Analysis Logs" subtitle="Latest scans from your workspace">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[700px] border-separate border-spacing-y-2 text-sm">
            <thead>
              <tr className="text-left text-xs uppercase tracking-[0.08em] text-slate-500">
                <th className="px-3 py-1.5">Date</th>
                <th className="px-3 py-1.5">Contract</th>
                <th className="px-3 py-1.5">Chain</th>
                <th className="px-3 py-1.5">Score</th>
                <th className="px-3 py-1.5">Risk</th>
              </tr>
            </thead>
            <tbody>
              {reportRows.map((row) => (
                <tr key={`${row.date}-${row.address}`} className="bg-white/75 text-slate-700">
                  <td className="rounded-l-2xl px-3 py-3">{row.date}</td>
                  <td className="px-3 py-3 font-semibold text-slate-900">{row.address}</td>
                  <td className="px-3 py-3">{row.chain}</td>
                  <td className="px-3 py-3 font-semibold">{row.score}</td>
                  <td className="rounded-r-2xl px-3 py-3">{row.level}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </div>
  )
}

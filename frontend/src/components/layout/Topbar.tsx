import { Bell, Menu, Search, Sparkles } from 'lucide-react'

type TopbarProps = {
  isSidebarOpen: boolean
  onToggleSidebar: () => void
}

export function Topbar({ isSidebarOpen, onToggleSidebar }: TopbarProps) {
  return (
    <header className="glass-card px-4 py-3 sm:px-5">
      <div className="mb-3 flex items-center justify-between sm:hidden">
        <button
          type="button"
          onClick={onToggleSidebar}
          aria-expanded={isSidebarOpen}
          aria-controls="mobile-navigation"
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/70 bg-white/80 text-slate-600 transition-colors hover:text-slate-900"
        >
          <Menu className="h-5 w-5" />
        </button>
        <p className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-500">
          Navigation
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
        <label className="relative min-w-0 w-full sm:min-w-[220px] sm:flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search contract address..."
            className="h-10 w-full rounded-xl border border-white/60 bg-white/70 pl-9 pr-3 text-sm text-slate-700 outline-none transition-all focus:border-indigo-300 focus:ring-2 focus:ring-indigo-100"
          />
        </label>

        <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
          <select className="h-10 w-full rounded-xl border border-white/60 bg-white/80 px-3 text-sm font-medium text-slate-700 outline-none transition-all focus:border-indigo-300 focus:ring-2 focus:ring-indigo-100 sm:w-auto">
            <option>Solana</option>
            <option>Ethereum</option>
            <option>Base</option>
            <option>BNB Chain</option>
          </select>

          <button className="inline-flex h-10 w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 text-sm font-semibold text-white shadow-[0_10px_24px_rgba(91,95,239,0.3)] transition-all hover:bg-indigo-500 sm:w-auto">
            <Sparkles className="h-4 w-4" />
            Quick Scan
          </button>

          <button
            aria-label="notifications"
            className="inline-flex h-10 w-full items-center justify-center rounded-xl border border-white/60 bg-white/70 text-slate-600 transition-colors hover:text-slate-900 sm:w-10"
          >
            <Bell className="h-4 w-4" />
          </button>

          <div className="inline-flex h-10 min-w-0 w-full items-center rounded-xl border border-white/60 bg-white/75 px-2.5 sm:w-auto">
            <div className="mr-2 h-7 w-7 shrink-0 rounded-full bg-[linear-gradient(160deg,#5B5FEF_0%,#7D97F8_52%,#9FD8D0_100%)]" />
            <div className="min-w-0">
              <p className="truncate text-xs font-semibold text-slate-800">Analyst</p>
              <p className="truncate text-[11px] text-slate-500">Premium</p>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

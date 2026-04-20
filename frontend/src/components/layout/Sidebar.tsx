import clsx from 'clsx'
import {
  BarChart3,
  Droplets,
  LayoutDashboard,
  LogOut,
  Search,
  Settings,
  ShieldCheck,
  Star,
  Users,
  X,
} from 'lucide-react'
import { type ComponentType } from 'react'
import { NavLink } from 'react-router-dom'

type NavItem = {
  label: string
  path: string
  icon: ComponentType<{ className?: string }>
  end?: boolean
}

const mainNavItems: NavItem[] = [
  { label: 'Dashboard', path: '/', icon: LayoutDashboard, end: true },
  { label: 'Token Scanner', path: '/scanner', icon: Search },
  { label: 'Liquidity', path: '/liquidity', icon: Droplets },
  { label: 'Holders', path: '/holders', icon: Users },
  { label: 'Watchlist', path: '/watchlist', icon: Star },
  { label: 'Reports', path: '/reports', icon: BarChart3 },
]

const accountItems: NavItem[] = [
  { label: 'Settings', path: '/settings', icon: Settings },
  { label: 'Logout', path: '/logout', icon: LogOut },
]

type SidebarProps = {
  isOpen: boolean
  onClose: () => void
}

function navClass(isActive: boolean) {
  return clsx(
    'group inline-flex w-full items-center gap-2 rounded-2xl px-3 py-2 text-sm font-medium transition-all duration-200',
    isActive
      ? 'bg-indigo-100 text-indigo-700 shadow-[inset_0_0_0_1px_rgba(91,95,239,0.28)]'
      : 'text-slate-600 hover:bg-white/80 hover:text-slate-900',
  )
}

export function Sidebar({ isOpen, onClose }: SidebarProps) {
  return (
    <aside
      id="mobile-navigation"
      className={clsx(
        'glass-card fixed inset-x-4 top-4 z-40 flex max-h-[calc(100vh-2rem)] flex-col overflow-y-auto overscroll-contain bg-white/90 p-4 shadow-2xl transition-all duration-300',
        isOpen
          ? 'translate-y-0 opacity-100 pointer-events-auto'
          : '-translate-y-2 opacity-0 pointer-events-none',
        'lg:pointer-events-auto lg:translate-y-0 lg:opacity-100 lg:inset-x-auto lg:top-6 lg:left-[max(1.5rem,calc((100vw-1320px)/2+1.5rem))] lg:z-20 lg:h-[calc(100vh-3rem)] lg:w-60 lg:max-h-none lg:bg-white/85 lg:shadow-glass',
      )}
    >
      <div className="mb-4 flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
            RugRadar
          </p>
          <h1 className="mt-1 font-display text-lg font-semibold text-slate-900">
            Risk Intelligence
          </h1>
        </div>
        <div className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-medium text-emerald-700">
          <ShieldCheck className="h-3.5 w-3.5" />
          <span>Live</span>
        </div>
      </div>

      <button
        type="button"
        onClick={onClose}
        className="mb-4 inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-white/70 bg-white/80 text-sm font-semibold text-slate-600 transition-colors hover:text-slate-900 lg:hidden"
      >
        <X className="h-4 w-4" />
        Close Navigation
      </button>

      <p className="mb-2 text-xs font-semibold uppercase tracking-[0.13em] text-slate-500">
        Navigation
      </p>
      <nav className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:flex lg:flex-col">
        {mainNavItems.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              onClick={onClose}
              className={({ isActive }) => navClass(isActive)}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </NavLink>
          )
        })}
      </nav>

      <p className="mb-2 mt-5 text-xs font-semibold uppercase tracking-[0.13em] text-slate-500">
        Account
      </p>
      <nav className="grid grid-cols-2 gap-2 lg:flex lg:flex-col">
        {accountItems.map((item) => {
          const Icon = item.icon
          return (
            <NavLink
              key={item.path}
              to={item.path}
              onClick={onClose}
              className={({ isActive }) => navClass(isActive)}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </NavLink>
          )
        })}
      </nav>
    </aside>
  )
}

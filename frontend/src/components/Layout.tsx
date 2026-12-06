import { useState } from 'react'
import { Link, NavLink, Outlet } from 'react-router-dom'
import { Activity, History, LayoutDashboard, Leaf, LogIn, LogOut, PanelLeftClose, PanelLeftOpen, ScanLine, Sprout } from 'lucide-react'
import { useApiStatus } from '../hooks/useApiStatus'
import { useI18n } from '../i18n/LanguageContext'
import type { TKey } from '../i18n'
import { useAuth } from '../context/AuthContext'
import { Switchers } from './Switchers'

const nav: { to: string; label: TKey; icon: typeof Leaf; end?: boolean }[] = [
  { to: '/', label: 'nav.home', icon: LayoutDashboard, end: true },
  { to: '/plants', label: 'nav.plants', icon: Sprout },
  { to: '/scan', label: 'nav.scan', icon: ScanLine },
  { to: '/timeline', label: 'nav.timeline', icon: History },
  { to: '/environment', label: 'nav.environment', icon: Activity },
]

function ConnectionPill({ compact = false }: { compact?: boolean }) {
  const status = useApiStatus()
  const { t } = useI18n()
  const map = {
    checking: ['bg-bark/50', t('conn.checking')],
    online: ['bg-fern-light', t('conn.online')],
    offline: ['bg-blight', t('conn.offline')],
  } as const
  return (
    <div role="status" className="flex items-center gap-2 text-sm text-white/80">
      <span className={`h-2 w-2 rounded-full ${map[status][0]}`} />
      <span className={compact ? 'sr-only' : ''}>{map[status][1]}</span>
    </div>
  )
}

function AccountButton({ compact = false }: { compact?: boolean }) {
  const { username, logout } = useAuth()
  const { t } = useI18n()
  const cls = 'flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-white/80 hover:bg-canopy-800'
  if (!username) {
    return (
      <Link to="/login" className={cls} title={t('auth.login')}>
        <LogIn className="h-5 w-5 shrink-0" aria-hidden />
        <span className={compact ? 'sr-only' : ''}>{t('auth.login')}</span>
      </Link>
    )
  }
  return (
    <button type="button" onClick={logout} className={cls} title={`${username}: ${t('auth.logout')}`}>
      <LogOut className="h-5 w-5 shrink-0" aria-hidden />
      <span className={compact ? 'sr-only' : 'truncate'}>{username} · {t('auth.logout')}</span>
    </button>
  )
}

/** Свёрнуто ли боковое меню. Выбор запоминается в браузере. */
function useCollapsed() {
  const [collapsed, setCollapsed] = useState(() => {
    try {
      return localStorage.getItem('sidebar') === 'closed'
    } catch {
      return false
    }
  })
  const toggle = () => {
    setCollapsed(!collapsed)
    try {
      localStorage.setItem('sidebar', collapsed ? 'open' : 'closed')
    } catch {
      /* хранилище недоступно */
    }
  }
  return [collapsed, toggle] as const
}

export default function Layout() {
  const { t } = useI18n()
  const [collapsed, toggle] = useCollapsed()
  const toggleLabel = collapsed ? t('nav.expand') : t('nav.collapse')
  return (
    <div className="min-h-screen md:flex">
      <aside className={`sticky top-0 hidden h-screen shrink-0 flex-col overflow-y-auto bg-canopy-900 text-white transition-[width] md:flex ${
        collapsed ? 'w-16 items-center px-2 py-5' : 'w-60 p-5'}`}>
        <div className={`mb-8 flex items-center gap-2 font-display text-xl font-bold ${collapsed ? 'flex-col' : ''}`}>
          <Leaf className="h-6 w-6 shrink-0 text-fern-light" aria-hidden />
          {!collapsed && <span className="flex-1">Tamyr Tech</span>}
          <button type="button" onClick={toggle} aria-label={toggleLabel} aria-expanded={!collapsed} title={toggleLabel}
            className="rounded-lg p-1.5 text-white/70 hover:bg-canopy-800 hover:text-white">
            {collapsed ? <PanelLeftOpen className="h-5 w-5" aria-hidden /> : <PanelLeftClose className="h-5 w-5" aria-hidden />}
          </button>
        </div>
        <nav className="flex flex-1 flex-col gap-1" aria-label={t('nav.aria')}>
          {nav.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end} title={collapsed ? t(label) : undefined}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                  isActive ? 'bg-canopy-700 text-white' : 'text-white/70 hover:bg-canopy-800'}`}>
              <Icon className="h-5 w-5 shrink-0" aria-hidden />
              <span className={collapsed ? 'sr-only' : ''}>{t(label)}</span>
            </NavLink>
          ))}
        </nav>
        <div className="mb-2"><AccountButton compact={collapsed} /></div>
        {!collapsed && <div className="mb-4"><Switchers /></div>}
        <ConnectionPill compact={collapsed} />
      </aside>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex items-center justify-between gap-2 bg-canopy-900 px-4 py-3 text-white md:hidden">
          <span className="flex items-center gap-2 font-display font-bold">
            <Leaf className="h-5 w-5 text-fern-light" aria-hidden /> Tamyr Tech
          </span>
          <div className="flex items-center gap-3">
            <Switchers />
            <AccountButton compact />
            <ConnectionPill compact />
          </div>
        </header>
        <main className="mx-auto w-full max-w-6xl flex-1 px-4 pb-24 pt-6 md:px-8 md:pb-10 md:pt-8">
          <Outlet />
        </main>
        <nav aria-label={t('nav.aria')} className="fixed inset-x-0 bottom-0 z-10 flex border-t border-mist-line bg-mist-card md:hidden">
          {nav.map(({ to, label, icon: Icon, end }) => (
            <NavLink key={to} to={to} end={end}
              className={({ isActive }) =>
                `flex flex-1 flex-col items-center gap-0.5 py-2 text-xs font-medium ${isActive ? 'text-fern' : 'text-bark'}`}>
              <Icon className="h-5 w-5" aria-hidden /> {t(label)}
            </NavLink>
          ))}
        </nav>
      </div>
    </div>
  )
}

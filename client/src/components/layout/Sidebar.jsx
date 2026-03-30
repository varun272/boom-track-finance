import { NavLink } from 'react-router-dom'
import { LayoutDashboard, ReceiptText } from 'lucide-react'
import clsx from 'clsx'

const nav = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/transactions', label: 'Transactions', icon: ReceiptText },
]

export default function Sidebar() {
  return (
    <aside className="hidden w-64 shrink-0 border-r border-slate-800 bg-slate-950 lg:block">
      <div className="px-5 py-5">
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 rounded-xl bg-emerald-500/15 ring-1 ring-emerald-400/30" />
          <div>
            <p className="text-sm font-semibold text-slate-100">BoomTrack Finance</p>
            <p className="text-xs text-slate-400">Personal finance</p>
          </div>
        </div>
      </div>

      <nav className="px-3 pb-5">
        {nav.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              clsx(
                'mb-1 flex items-center gap-3 rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-slate-900 hover:text-slate-100',
                isActive && 'bg-slate-900 text-slate-100 ring-1 ring-slate-800'
              )
            }
          >
            <item.icon className="h-4 w-4" />
            {item.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  )
}


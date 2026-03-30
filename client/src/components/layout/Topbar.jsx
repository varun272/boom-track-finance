import Button from '../ui/Button'
import { useAuth } from '../../context/AuthContext'
import { LogOut } from 'lucide-react'

export default function Topbar() {
  const { user, logout } = useAuth()

  return (
    <header className="sticky top-0 z-10 border-b border-slate-800 bg-slate-950/70 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 lg:px-6">
        <div className="lg:hidden">
          <p className="text-sm font-semibold text-slate-100">BoomTrack Finance</p>
          <p className="text-xs text-slate-400">Personal finance</p>
        </div>
        <div className="hidden lg:block" />
        <div className="flex items-center gap-3">
          <div className="hidden text-right sm:block">
            <p className="text-sm font-medium text-slate-100">{user?.email}</p>
            <p className="text-xs text-slate-400">Signed in</p>
          </div>
          <Button variant="secondary" size="sm" onClick={logout}>
            <LogOut className="h-4 w-4" />
            Logout
          </Button>
        </div>
      </div>
    </header>
  )
}


import { Link } from 'react-router-dom'
import Button from '../components/ui/Button'

export default function NotFound() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto flex min-h-screen max-w-3xl items-center justify-center px-4">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-8 text-center">
          <p className="text-sm font-semibold text-slate-300">404</p>
          <h1 className="mt-2 text-2xl font-semibold">Page not found</h1>
          <p className="mt-2 text-sm text-slate-400">
            The page you’re looking for doesn’t exist.
          </p>
          <div className="mt-6 flex justify-center">
            <Link to="/dashboard">
              <Button>Go to dashboard</Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}


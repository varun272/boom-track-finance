import { useMemo, useState } from 'react'
import { Navigate, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'

export default function AuthPage() {
  const navigate = useNavigate()
  const { setAuth, isAuthed } = useAuth()

  const [mode, setMode] = useState('login') // login | register
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const title = useMemo(
    () => (mode === 'login' ? 'Welcome back' : 'Create your account'),
    [mode]
  )

  if (isAuthed) return <Navigate to="/dashboard" replace />

  async function onSubmit(e) {
    e.preventDefault()
    setError('')

    const nextEmail = email.trim().toLowerCase()
    if (!nextEmail) return setError('Email is required.')
    if (!password || password.length < 6)
      return setError('Password must be at least 6 characters.')

    try {
      setLoading(true)
      const usersRaw = localStorage.getItem('mock_users')
      const users = usersRaw ? JSON.parse(usersRaw) : []

      if (mode === 'register') {
        const exists = users.some((u) => u.email === nextEmail)
        if (exists) {
          setError('Email already in use.')
          return
        }
        const newUser = {
          _id: crypto.randomUUID(),
          email: nextEmail,
          password,
        }
        localStorage.setItem('mock_users', JSON.stringify([...users, newUser]))
        setAuth({ _id: newUser._id, email: newUser.email }, `mock-token-${newUser._id}`)
      } else {
        const user = users.find((u) => u.email === nextEmail && u.password === password)
        if (!user) {
          setError('Invalid credentials.')
          return
        }
        setAuth({ _id: user._id, email: user.email }, `mock-token-${user._id}`)
      }
      navigate('/dashboard', { replace: true })
    } catch (err) {
      setError('Unable to sign in right now.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <div className="mx-auto flex min-h-screen w-full max-w-6xl items-center px-4 lg:px-6">
        <div className="grid w-full gap-10 lg:grid-cols-2">
          <div className="hidden lg:block">
            <div className="rounded-2xl border border-slate-800 bg-gradient-to-br from-slate-900 to-slate-950 p-8">
              <p className="text-sm font-semibold text-emerald-300">BoomTrack Finance</p>
              <h1 className="mt-3 text-4xl font-semibold tracking-tight">
                A clean, modern way to track your money.
              </h1>
              <p className="mt-4 text-slate-300">
                Income and expense tracking, analytics, and category insights.
              </p>
              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-slate-800 bg-slate-950/40 p-4">
                  <p className="text-xs text-slate-400">Balance</p>
                  <p className="mt-1 text-lg font-semibold">$—</p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-950/40 p-4">
                  <p className="text-xs text-slate-400">Income</p>
                  <p className="mt-1 text-lg font-semibold text-emerald-300">
                    $—
                  </p>
                </div>
                <div className="rounded-xl border border-slate-800 bg-slate-950/40 p-4">
                  <p className="text-xs text-slate-400">Expenses</p>
                  <p className="mt-1 text-lg font-semibold text-rose-300">$—</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mx-auto w-full max-w-md">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/40 p-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-xl font-semibold">{title}</h2>
                  <p className="mt-1 text-sm text-slate-400">
                    {mode === 'login'
                      ? 'Sign in to your account'
                      : 'Create an account in seconds'}
                  </p>
                </div>
                <div className="rounded-xl bg-emerald-500/15 px-3 py-1 text-xs font-semibold text-emerald-200 ring-1 ring-emerald-400/25">
                  {mode === 'login' ? 'Login' : 'Register'}
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 rounded-xl bg-slate-950 p-1 ring-1 ring-slate-800">
                <button
                  type="button"
                  onClick={() => setMode('login')}
                  className={`rounded-lg px-3 py-2 text-sm ${
                    mode === 'login'
                      ? 'bg-slate-900 text-slate-100'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => setMode('register')}
                  className={`rounded-lg px-3 py-2 text-sm ${
                    mode === 'register'
                      ? 'bg-slate-900 text-slate-100'
                      : 'text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Register
                </button>
              </div>

              <form className="mt-5 space-y-4" onSubmit={onSubmit}>
                <Input
                  label="Email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@company.com"
                  autoComplete="email"
                />
                <Input
                  label="Password"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                />

                {error ? (
                  <div className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-3 py-2 text-sm text-rose-200">
                    {error}
                  </div>
                ) : null}

                <Button className="w-full" type="submit" disabled={loading}>
                  {loading
                    ? 'Please wait...'
                    : mode === 'login'
                      ? 'Sign in'
                      : 'Create account'}
                </Button>
              </form>
            </div>
            <p className="mt-4 text-center text-xs text-slate-500">
              By continuing, you agree to keep your credentials secure.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}


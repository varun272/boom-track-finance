import { useMemo, useState } from 'react'
import AppShell from '../components/layout/AppShell'
import Button from '../components/ui/Button'
import { useTransactions } from '../hooks/useTransactions'
import TransactionModal from '../components/transactions/TransactionModal'
import { formatCurrency, formatDateShort, monthKey } from '../lib/format'
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

function Card({ label, value, tone = 'neutral' }) {
  const toneClass =
    tone === 'income'
      ? 'text-emerald-300'
      : tone === 'expense'
        ? 'text-rose-300'
        : 'text-slate-100'
  return (
    <article className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
      <p className="text-sm text-slate-400">{label}</p>
      <p className={`mt-2 text-2xl font-semibold ${toneClass}`}>{value}</p>
    </article>
  )
}

export default function DashboardPage() {
  const { items, loading, error, totals, create } = useTransactions()
  const [open, setOpen] = useState(false)
  const [saving, setSaving] = useState(false)

  const recent = useMemo(() => items.slice(0, 6), [items])

  const monthly = useMemo(() => {
    const map = new Map()
    for (const t of items) {
      const key = monthKey(t.date)
      if (!key) continue
      const cur = map.get(key) || { month: key, income: 0, expense: 0 }
      if (t.type === 'income') cur.income += Number(t.amount || 0)
      if (t.type === 'expense') cur.expense += Number(t.amount || 0)
      map.set(key, cur)
    }
    return Array.from(map.values()).sort((a, b) => a.month.localeCompare(b.month)).slice(-6)
  }, [items])

  const categoryBreakdown = useMemo(() => {
    const map = new Map()
    for (const t of items) {
      if (t.type !== 'expense') continue
      const k = t.category || 'Other'
      map.set(k, (map.get(k) || 0) + Number(t.amount || 0))
    }
    return Array.from(map.entries())
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 8)
  }, [items])

  async function onSave(payload) {
    try {
      setSaving(true)
      await create(payload)
      setOpen(false)
    } finally {
      setSaving(false)
    }
  }

  return (
    <AppShell>
      <div className="flex flex-col gap-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">Dashboard</h1>
            <p className="mt-1 text-sm text-slate-400">
              Your balance, trends, and recent activity.
            </p>
          </div>
          <Button onClick={() => setOpen(true)}>Add transaction</Button>
        </div>

        {error ? (
          <div className="rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
            {error}
          </div>
        ) : null}

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Card label="Balance" value={formatCurrency(totals.balance)} />
          <Card label="Total income" value={formatCurrency(totals.income)} tone="income" />
          <Card
            label="Total expenses"
            value={formatCurrency(totals.expenses)}
            tone="expense"
          />
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
            <div className="mb-3 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold text-slate-100">
                  Monthly income vs expenses
                </h2>
                <p className="mt-0.5 text-xs text-slate-400">Last 6 months</p>
              </div>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthly}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(148,163,184,0.15)" />
                  <XAxis dataKey="month" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                  <YAxis tick={{ fill: '#94a3b8', fontSize: 12 }} />
                  <Tooltip
                    contentStyle={{
                      background: '#020617',
                      border: '1px solid rgba(148,163,184,0.2)',
                      borderRadius: 12,
                      color: '#e2e8f0',
                    }}
                    formatter={(v) => formatCurrency(v)}
                  />
                  <Legend />
                  <Bar dataKey="income" fill="#34d399" radius={[8, 8, 0, 0]} />
                  <Bar dataKey="expense" fill="#fb7185" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>

          <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
            <div className="mb-3">
              <h2 className="text-sm font-semibold text-slate-100">Expense categories</h2>
              <p className="mt-0.5 text-xs text-slate-400">Top categories</p>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Tooltip
                    contentStyle={{
                      background: '#020617',
                      border: '1px solid rgba(148,163,184,0.2)',
                      borderRadius: 12,
                      color: '#e2e8f0',
                    }}
                    formatter={(v) => formatCurrency(v)}
                  />
                  <Pie
                    data={categoryBreakdown}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={55}
                    outerRadius={85}
                    fill="#60a5fa"
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </section>
        </div>

        <section className="rounded-2xl border border-slate-800 bg-slate-900/40 p-5">
          <div className="mb-3 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-slate-100">Recent transactions</h2>
              <p className="mt-0.5 text-xs text-slate-400">Latest activity</p>
            </div>
            <Button variant="secondary" size="sm" onClick={() => setOpen(true)}>
              Add
            </Button>
          </div>

          {loading ? (
            <p className="text-sm text-slate-400">Loading...</p>
          ) : recent.length === 0 ? (
            <p className="text-sm text-slate-400">No transactions yet.</p>
          ) : (
            <div className="divide-y divide-slate-800 overflow-hidden rounded-xl border border-slate-800">
              {recent.map((t) => (
                <div
                  key={t._id}
                  className="flex items-center justify-between bg-slate-950/40 px-4 py-3"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium text-slate-100">
                      {t.category}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {formatDateShort(t.date)}
                      {t.notes ? ` • ${t.notes}` : ''}
                    </p>
                  </div>
                  <div
                    className={`text-sm font-semibold ${
                      t.type === 'income' ? 'text-emerald-300' : 'text-rose-300'
                    }`}
                  >
                    {t.type === 'income' ? '+' : '-'}
                    {formatCurrency(t.amount)}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      <TransactionModal
        open={open}
        onClose={() => setOpen(false)}
        onSave={onSave}
        saving={saving}
      />
    </AppShell>
  )
}


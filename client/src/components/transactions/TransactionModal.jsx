import { useEffect, useMemo, useState } from 'react'
import Button from '../ui/Button'
import Input from '../ui/Input'

const defaultState = {
  amount: '',
  type: 'expense',
  category: '',
  date: new Date().toISOString().slice(0, 10),
  notes: '',
}

export default function TransactionModal({
  open,
  onClose,
  initial,
  onSave,
  saving,
}) {
  const isEdit = Boolean(initial?._id)
  const [form, setForm] = useState(defaultState)
  const [errors, setErrors] = useState({})

  useEffect(() => {
    if (!open) return
    if (initial) {
      setForm({
        amount: String(initial.amount ?? ''),
        type: initial.type || 'expense',
        category: initial.category || '',
        date: initial.date ? new Date(initial.date).toISOString().slice(0, 10) : defaultState.date,
        notes: initial.notes || '',
      })
    } else {
      setForm(defaultState)
    }
    setErrors({})
  }, [initial, open])

  const title = useMemo(() => (isEdit ? 'Edit transaction' : 'Add transaction'), [isEdit])

  if (!open) return null

  function validate(next) {
    const e = {}
    const n = Number(next.amount)
    if (!next.amount || Number.isNaN(n) || n <= 0) e.amount = 'Enter a valid amount.'
    if (!['income', 'expense'].includes(next.type)) e.type = 'Choose income or expense.'
    if (!next.category.trim()) e.category = 'Category is required.'
    if (!next.date) e.date = 'Date is required.'
    return e
  }

  async function submit(e) {
    e.preventDefault()
    const next = { ...form, category: form.category.trim() }
    const eMap = validate(next)
    setErrors(eMap)
    if (Object.keys(eMap).length) return
    await onSave({
      amount: Number(next.amount),
      type: next.type,
      category: next.category,
      date: next.date,
      notes: next.notes,
    })
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 px-4">
      <div className="w-full max-w-lg rounded-2xl border border-slate-800 bg-slate-950 shadow-xl">
        <div className="flex items-center justify-between border-b border-slate-800 px-5 py-4">
          <div>
            <h3 className="text-base font-semibold text-slate-100">{title}</h3>
            <p className="mt-0.5 text-xs text-slate-400">
              {isEdit ? 'Update details and save changes.' : 'Add income or expense to your ledger.'}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-2 py-1 text-sm text-slate-400 hover:bg-slate-900 hover:text-slate-200"
          >
            ✕
          </button>
        </div>

        <form onSubmit={submit} className="space-y-4 px-5 py-5">
          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Amount"
              inputMode="decimal"
              value={form.amount}
              onChange={(e) => setForm((p) => ({ ...p, amount: e.target.value }))}
              placeholder="0.00"
              error={errors.amount}
            />

            <label className="block">
              <span className="mb-1 block text-sm text-slate-300">Type</span>
              <select
                className={`h-10 w-full rounded-lg border bg-slate-950 px-3 text-sm text-slate-100 focus:outline-none focus:ring-2 ${
                  errors.type
                    ? 'border-rose-500/70 focus:ring-rose-400/30'
                    : 'border-slate-700 focus:ring-emerald-400/30'
                }`}
                value={form.type}
                onChange={(e) => setForm((p) => ({ ...p, type: e.target.value }))}
              >
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
              {errors.type ? <p className="mt-1 text-xs text-rose-300">{errors.type}</p> : null}
            </label>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <Input
              label="Category"
              value={form.category}
              onChange={(e) => setForm((p) => ({ ...p, category: e.target.value }))}
              placeholder="e.g. Groceries"
              error={errors.category}
            />
            <Input
              label="Date"
              type="date"
              value={form.date}
              onChange={(e) => setForm((p) => ({ ...p, date: e.target.value }))}
              error={errors.date}
            />
          </div>

          <label className="block">
            <span className="mb-1 block text-sm text-slate-300">Notes</span>
            <textarea
              className="min-h-24 w-full resize-none rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-emerald-400/30"
              value={form.notes}
              onChange={(e) => setForm((p) => ({ ...p, notes: e.target.value }))}
              placeholder="Optional"
            />
          </label>

          <div className="flex items-center justify-end gap-3 pt-2">
            <Button variant="secondary" onClick={onClose} type="button">
              Cancel
            </Button>
            <Button type="submit" disabled={saving}>
              {saving ? 'Saving...' : isEdit ? 'Save changes' : 'Add transaction'}
            </Button>
          </div>
        </form>
      </div>
    </div>
  )
}


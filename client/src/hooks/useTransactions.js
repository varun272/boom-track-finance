import { useCallback, useEffect, useMemo, useState } from 'react'
import { useAuth } from '../context/AuthContext'

function readAll() {
  try {
    return JSON.parse(localStorage.getItem('mock_transactions') || '[]')
  } catch {
    return []
  }
}

function writeAll(items) {
  localStorage.setItem('mock_transactions', JSON.stringify(items))
}

export function useTransactions() {
  const { user } = useAuth()
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  const refresh = useCallback(async () => {
    try {
      setError('')
      setLoading(true)
      const all = readAll()
      const mine = all
        .filter((t) => t.userId === user?._id)
        .sort((a, b) => new Date(b.date) - new Date(a.date))
      setItems(mine)
    } catch {
      setError('Failed to load transactions.')
    } finally {
      setLoading(false)
    }
  }, [user?._id])

  useEffect(() => {
    refresh()
  }, [refresh])

  const totals = useMemo(() => {
    const income = items
      .filter((t) => t.type === 'income')
      .reduce((sum, t) => sum + Number(t.amount || 0), 0)
    const expenses = items
      .filter((t) => t.type === 'expense')
      .reduce((sum, t) => sum + Number(t.amount || 0), 0)
    const balance = income - expenses
    return { income, expenses, balance }
  }, [items])

  const actions = useMemo(() => {
    async function create(payload) {
      const next = {
        _id: crypto.randomUUID(),
        userId: user?._id,
        ...payload,
        createdAt: new Date().toISOString(),
      }
      const all = readAll()
      const updated = [next, ...all]
      writeAll(updated)
      setItems((prev) => [next, ...prev])
      return next
    }

    async function update(id, payload) {
      const all = readAll()
      const updatedAll = all.map((t) => (t._id === id ? { ...t, ...payload } : t))
      writeAll(updatedAll)
      const next = updatedAll.find((t) => t._id === id)
      setItems((prev) => prev.map((t) => (t._id === id ? next : t)))
      return next
    }

    async function remove(id) {
      const all = readAll()
      const updatedAll = all.filter((t) => t._id !== id)
      writeAll(updatedAll)
      setItems((prev) => prev.filter((t) => t._id !== id))
    }

    return { create, update, remove }
  }, [user?._id])

  return { items, setItems, loading, error, refresh, totals, ...actions }
}


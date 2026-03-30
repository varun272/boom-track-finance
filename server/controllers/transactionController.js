const mongoose = require('mongoose')
const Transaction = require('../models/Transaction')

async function createTransaction(req, res) {
  try {
    const userId = req.user?.id
    const { amount, type, category, date, notes } = req.body || {}

    if (!userId) return res.status(401).json({ message: 'Unauthorized' })
    if (amount === undefined || amount === null || Number.isNaN(Number(amount))) {
      return res.status(400).json({ message: 'Amount is required' })
    }
    if (!['income', 'expense'].includes(type)) {
      return res.status(400).json({ message: 'Type must be income or expense' })
    }
    if (!category) return res.status(400).json({ message: 'Category is required' })
    if (!date) return res.status(400).json({ message: 'Date is required' })

    const tx = await Transaction.create({
      userId,
      amount: Number(amount),
      type,
      category: String(category).trim(),
      date: new Date(date),
      notes: notes ? String(notes) : '',
    })

    return res.status(201).json(tx)
  } catch (error) {
    return res.status(500).json({ message: 'Failed to create transaction' })
  }
}

async function getTransactions(req, res) {
  try {
    const userId = req.user?.id
    if (!userId) return res.status(401).json({ message: 'Unauthorized' })

    const items = await Transaction.find({ userId })
      .sort({ date: -1, createdAt: -1 })
      .lean()
    return res.status(200).json(items)
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch transactions' })
  }
}

async function updateTransaction(req, res) {
  try {
    const userId = req.user?.id
    const { id } = req.params
    if (!userId) return res.status(401).json({ message: 'Unauthorized' })
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: 'Invalid transaction id' })
    }

    const updates = {}
    const { amount, type, category, date, notes } = req.body || {}
    if (amount !== undefined) {
      if (Number.isNaN(Number(amount))) {
        return res.status(400).json({ message: 'Amount must be a number' })
      }
      updates.amount = Number(amount)
    }
    if (type !== undefined) {
      if (!['income', 'expense'].includes(type)) {
        return res.status(400).json({ message: 'Type must be income or expense' })
      }
      updates.type = type
    }
    if (category !== undefined) updates.category = String(category).trim()
    if (date !== undefined) updates.date = new Date(date)
    if (notes !== undefined) updates.notes = String(notes)

    const tx = await Transaction.findOneAndUpdate(
      { _id: id, userId },
      { $set: updates },
      { new: true }
    )

    if (!tx) return res.status(404).json({ message: 'Transaction not found' })
    return res.status(200).json(tx)
  } catch (error) {
    return res.status(500).json({ message: 'Failed to update transaction' })
  }
}

async function deleteTransaction(req, res) {
  try {
    const userId = req.user?.id
    const { id } = req.params
    if (!userId) return res.status(401).json({ message: 'Unauthorized' })
    if (!mongoose.isValidObjectId(id)) {
      return res.status(400).json({ message: 'Invalid transaction id' })
    }

    const deleted = await Transaction.findOneAndDelete({ _id: id, userId })
    if (!deleted) return res.status(404).json({ message: 'Transaction not found' })
    return res.status(200).json({ message: 'Deleted' })
  } catch (error) {
    return res.status(500).json({ message: 'Failed to delete transaction' })
  }
}

module.exports = {
  createTransaction,
  getTransactions,
  updateTransaction,
  deleteTransaction,
}


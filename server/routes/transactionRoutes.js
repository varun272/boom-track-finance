const express = require('express')
const { requireAuth } = require('../middleware/auth')
const {
  createTransaction,
  getTransactions,
  updateTransaction,
  deleteTransaction,
} = require('../controllers/transactionController')

const router = express.Router()

router.use(requireAuth)

router.get('/', getTransactions)
router.post('/', createTransaction)
router.put('/:id', updateTransaction)
router.delete('/:id', deleteTransaction)

module.exports = router


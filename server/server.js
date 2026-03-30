const express = require('express')
const cors = require('cors')
require('dotenv').config()

const { connectDb } = require('./config/db')
const authRoutes = require('./routes/authRoutes')
const transactionRoutes = require('./routes/transactionRoutes')

const app = express()
const port = process.env.PORT || 5000
const mongoUri = process.env.MONGO_URI
const clientOrigin = process.env.CLIENT_ORIGIN || 'http://localhost:5173'

app.use(
  cors({
    origin: clientOrigin,
    credentials: true,
  })
)
app.use(express.json())

app.get('/api/health', (req, res) => {
  res.status(200).json({ message: 'API is running' })
})

app.use('/api/auth', authRoutes)
app.use('/api/transactions', transactionRoutes)

const startServer = async () => {
  try {
    await connectDb(mongoUri)
    console.log('Connected to MongoDB')

    app.listen(port, () => {
      console.log(`Server running on http://localhost:${port}`)
    })
  } catch (error) {
    console.error('Server startup failed:', error.message)
    process.exit(1)
  }
}

startServer()

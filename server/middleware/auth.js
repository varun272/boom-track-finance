const jwt = require('jsonwebtoken')

function requireAuth(req, res, next) {
  try {
    const authHeader = req.headers.authorization || ''
    const [scheme, token] = authHeader.split(' ')

    if (scheme !== 'Bearer' || !token) {
      return res.status(401).json({ message: 'Unauthorized' })
    }

    const secret = process.env.JWT_SECRET
    if (!secret) {
      return res.status(500).json({ message: 'JWT_SECRET is not configured' })
    }

    const payload = jwt.verify(token, secret)
    req.user = { id: payload.userId, email: payload.email }
    return next()
  } catch (err) {
    return res.status(401).json({ message: 'Unauthorized' })
  }
}

module.exports = { requireAuth }


import { Router } from 'express'
import Message from '../models/Message.js'

const router = Router()
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

router.post('/', async (req, res, next) => {
  try {
    const { name, email, body } = req.body ?? {}
    if (!name || !body || !EMAIL_RE.test(email ?? '')) {
      return res.status(400).json({ error: 'name, a valid email and body are required' })
    }
    const doc = await Message.create({ name, email, body })
    res.status(201).json({ id: doc._id })
  } catch (err) {
    next(err)
  }
})

export default router

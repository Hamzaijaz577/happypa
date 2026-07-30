import { Router } from 'express'
import fs from 'fs/promises'
import path from 'path'

const router = Router()
const DATA_FILE = path.resolve('./data/messages.json')

async function readMessages() {
  try {
    const raw = await fs.readFile(DATA_FILE, 'utf-8')
    return JSON.parse(raw)
  } catch {
    return []
  }
}

async function writeMessages(messages) {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true })
  await fs.writeFile(DATA_FILE, JSON.stringify(messages, null, 2))
}

router.post('/', async (req, res) => {
  const { name, email, message } = req.body || {}

  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are all required.' })
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailPattern.test(email)) {
    return res.status(400).json({ error: 'Please provide a valid email address.' })
  }

  const entry = {
    name: String(name).slice(0, 200),
    email: String(email).slice(0, 200),
    message: String(message).slice(0, 2000),
    receivedAt: new Date().toISOString(),
  }

  try {
    const messages = await readMessages()
    messages.push(entry)
    await writeMessages(messages)

    // TODO: hook up real email delivery here, e.g. with nodemailer:
    // await sendNotificationEmail(entry)

    res.status(201).json({ success: true })
  } catch (err) {
    console.error('Failed to save contact message:', err)
    res.status(500).json({ error: 'Something went wrong. Please try again.' })
  }
})

export default router

const express = require('express')
const router = express.Router()
const Message = require('../models/Message')

// GET messages for a room (last 50, oldest first)
router.get('/:room', async (req, res) => {
  try {
    const messages = await Message.find({ room: req.params.room })
      .sort({ createdAt: 1 })
      .limit(50)
      .select('-__v')
    res.json(messages)
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

// POST save a message
router.post('/', async (req, res) => {
  try {
    const { sender, text, room, avatar, timestamp } = req.body
    if (!sender || !text || !room) {
      return res.status(400).json({ error: 'sender, text, and room are required' })
    }
    const message = new Message({ sender, text, room, avatar, timestamp })
    const saved = await message.save()
    res.status(201).json(saved)
  } catch (err) {
    res.status(400).json({ error: err.message })
  }
})

// DELETE clear chat history for a room
router.delete('/:room', async (req, res) => {
  try {
    const result = await Message.deleteMany({ room: req.params.room })
    res.json({ message: 'Chat cleared', deleted: result.deletedCount })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})

module.exports = router
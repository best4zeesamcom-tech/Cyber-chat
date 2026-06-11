const mongoose = require('mongoose')

const messageSchema = new mongoose.Schema({
  sender: {
    type: String,
    required: true
  },
  text: {
    type: String,
    required: true
  },
  room: {
    type: String,
    required: true,
    default: 'general'
  },
  avatar: {
    type: String,
    default: '👤'
  },
  timestamp: {
    type: String,   // store as "HH:MM" string, same as what the frontend sends
    default: () =>
      new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
  }
}, {
  timestamps: { createdAt: 'createdAt', updatedAt: false }  // for sorting
})

// Index for fast room queries sorted by insertion order
messageSchema.index({ room: 1, createdAt: 1 })

module.exports = mongoose.model('Message', messageSchema)
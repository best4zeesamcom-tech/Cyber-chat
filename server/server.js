const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const http = require('http')
const { Server } = require('socket.io')
require('dotenv').config()

const app = express()
const server = http.createServer(app)

const io = new Server(server, {
  cors: {
    origin: 'http://localhost:5173',
    methods: ['GET', 'POST']
  }
})

app.use(cors())
app.use(express.json())

// Routes
const messageRoutes = require('./routes/messages')
app.use('/api/messages', messageRoutes)

// MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.log('❌ Error:', err))

// Socket.io
io.on('connection', (socket) => {
  console.log('⚡ User connected:', socket.id)

  socket.on('join_room', (room) => {
    socket.join(room)
  })

  socket.on('send_message', (data) => {
    socket.to(data.room).emit('receive_message', data)
  })

  socket.on('typing', (data) => {
    socket.to(data.room).emit('user_typing', data)
  })

  socket.on('stop_typing', (data) => {
    socket.to(data.room).emit('user_stop_typing', data)
  })

  socket.on('disconnect', () => {
    console.log('🔌 Disconnected:', socket.id)
  })
})

const PORT = process.env.PORT || 3000
server.listen(PORT, () => {
  console.log(`🚀 Server on port ${PORT}`)
})
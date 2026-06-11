import { useState, useEffect, useRef } from 'react'
import { socket } from './socket'
import axios from 'axios'
import Sidebar from './components/Sidebar'
import ChatWindow from './components/ChatWindow'
import ProfilePanel from './components/ProfilePanel'
import './App.css'

const contacts = [
  { id: 1, name: 'NeonCypher', username: '@neoncypher', phone: '+1 555 867-5309', lastMsg: 'See you in the cyber zone at 10pm! 🖥️', time: '15:42', online: true, avatar: 'https://randomuser.me/api/portraits/men/32.jpg', bio: 'Hacking the matrix since 2084 💙⚡', room: 'room_neoncypher', unread: 2 },
  { id: 2, name: 'Synthwave Crew', username: '@synthwave', phone: '+1 555 234-5678', lastMsg: 'New beat drop is live! 🎵', time: '14:20', online: false, avatar: 'https://randomuser.me/api/portraits/men/41.jpg', bio: 'Electronic music from the future 🎶', room: 'room_synthwave', unread: 0 },
  { id: 3, name: 'Tech News 2084', username: '@technews', phone: '+1 555 987-6543', lastMsg: 'New neural firmware update dropped...', time: '13:05', online: true, avatar: 'https://randomuser.me/api/portraits/men/15.jpg', bio: 'News from the technological future 🤖', room: 'room_technews', unread: 5 },
  { id: 4, name: 'VoidRunner', username: '@voidrunner', phone: '+1 555 765-4321', lastMsg: 'Data is safe on the quantum server...', time: '12:50', online: true, avatar: 'https://randomuser.me/api/portraits/men/15.jpg', bio: 'Running through the digital void 🌐', room: 'room_voidrunner', unread: 0 },
  { id: 5, name: 'Cyberpunk Devs', username: '@cpdevs', phone: '+1 555 543-2109', lastMsg: 'Maria: Pushed to repo successfully! ✅', time: '11:30', online: false, avatar: 'https://randomuser.me/api/portraits/men/41.jpg', bio: 'Developers of the dystopian future', room: 'room_cpdevs', unread: 1 },
  { id: 6, name: 'QuantumAI', username: '@quantumai', phone: '+1 555 321-0987', lastMsg: 'Finished the algorithm analysis', time: '10:15', online: true, avatar: 'https://randomuser.me/api/portraits/men/55.jpg', bio: 'Quantum artificial intelligence 🧬', room: 'room_quantum', unread: 0 },
  { id: 7, name: 'Neon City Updates', username: '@neoncity', phone: '+1 555 109-8765', lastMsg: '🚨 Alert: New event in the city...', time: '09:00', online: true, avatar: 'https://randomuser.me/api/portraits/men/55.jpg', bio: 'Live updates from neon city 🌃', room: 'room_neoncity', unread: 3 },
  { id: 8, name: 'PhantomCode', username: '@phantom', phone: '+1 555 876-5012', lastMsg: 'The work is almost complete', time: '08:45', online: false, avatar: 'https://randomuser.me/api/portraits/women/90.jpg', bio: 'Invisible code, real results 💫', room: 'room_phantom', unread: 0 },
]

const dummyMessages = {
  room_neoncypher: [
    { sender: 'NeonCypher', text: 'Hey, did you get access to the central server?', timestamp: '15:30', avatar: 'https://randomuser.me/api/portraits/men/32.jpg' },
    { sender: 'me', text: 'Yes! It was easier than I thought. Their firewall is outdated.', timestamp: '15:32', avatar: 'https://randomuser.me/api/portraits/men/1.jpg' },
    { sender: 'NeonCypher', text: 'Perfect! Now we need to extract the data before they notice.', timestamp: '15:35', avatar: 'https://randomuser.me/api/portraits/men/32.jpg' },
    { sender: 'me', text: 'Already on it. Using the quantum encryption protocol we built.', timestamp: '15:38', avatar: 'https://randomuser.me/api/portraits/men/1.jpg' },
    { sender: 'NeonCypher', text: 'Excellent! You are the best at this! 💙⚡', timestamp: '15:40', avatar: 'https://randomuser.me/api/portraits/men/32.jpg' },
    { sender: 'NeonCypher', text: 'See you in the cyber zone at 10pm! 🖥️', timestamp: '15:42', avatar: 'https://randomuser.me/api/portraits/men/32.jpg' },
  ],
  room_synthwave: [
    { sender: 'Synthwave Crew', text: 'New beat drop is live! 🎵', timestamp: '14:20', avatar: 'https://randomuser.me/api/portraits/men/41.jpg' },
    { sender: 'me', text: 'This one hits different! Already listening 🔥', timestamp: '14:22', avatar: 'https://randomuser.me/api/portraits/men/1.jpg' },
  ],
  room_quantum: [
    { sender: 'QuantumAI', text: 'Finished analyzing the quantum algorithms', timestamp: '10:15', avatar: 'https://randomuser.me/api/portraits/men/55.jpg' },
    { sender: 'me', text: 'What are the results?', timestamp: '10:16', avatar: 'https://randomuser.me/api/portraits/men/1.jpg' },
    { sender: 'QuantumAI', text: 'Efficiency increased by 340%. The data is incredible.', timestamp: '10:18', avatar: 'https://randomuser.me/api/portraits/men/55.jpg' },
  ],
  room_technews: [
    { sender: 'Tech News 2084', text: 'New neural firmware update dropped 🤖', timestamp: '13:05', avatar: 'https://randomuser.me/api/portraits/men/15.jpg' },
    { sender: 'me', text: 'Already installed it. Latency is insane now.', timestamp: '13:07', avatar: 'https://randomuser.me/api/portraits/men/1.jpg' },
    { sender: 'Tech News 2084', text: 'Watch out for the memory leak in v2.1 though 👀', timestamp: '13:09', avatar: 'https://randomuser.me/api/portraits/men/15.jpg' },
  ],
  room_neoncity: [
    { sender: 'Neon City Updates', text: '🚨 Alert: New event in sector 7 tonight!', timestamp: '09:00', avatar: 'https://randomuser.me/api/portraits/men/55.jpg' },
    { sender: 'me', text: 'Will be there. What time does it start?', timestamp: '09:02', avatar: 'https://randomuser.me/api/portraits/men/1.jpg' },
    { sender: 'Neon City Updates', text: '22:00 sharp. Dress code: neon only 🌃', timestamp: '09:03', avatar: 'https://randomuser.me/api/portraits/men/55.jpg' },
  ],
  room_cpdevs: [
    { sender: 'Cyberpunk Devs', text: 'Maria: Pushed to repo successfully! ✅', timestamp: '11:30', avatar: 'https://randomuser.me/api/portraits/men/41.jpg' },
    { sender: 'me', text: 'Nice! PR review is up', timestamp: '11:32', avatar: 'https://randomuser.me/api/portraits/men/1.jpg' },
  ],
}

const API = 'http://localhost:3000'

function App() {
  const [activeContact, setActiveContact] = useState(contacts[0])
  const [messages, setMessages] = useState(dummyMessages['room_neoncypher'] || [])
  const [input, setInput] = useState('')
  const [searchQuery, setSearchQuery] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [notifications, setNotifications] = useState(true)
  const [sound, setSound] = useState(true)
  const bottomRef = useRef(null)
  const typingTimeout = useRef(null)
  const currentRoom = useRef(activeContact.room)

  useEffect(() => {
    const room = activeContact.room
    currentRoom.current = room
    setIsTyping(false)

    // Show dummies immediately — chat never looks empty
    const base = dummyMessages[room] || []
    setMessages(base)

    socket.emit('join_room', room)

    // Append real DB messages on top of dummies
    axios.get(`${API}/api/messages/${room}`)
      .then(res => {
        if (currentRoom.current !== room) return
        if (res.data.length > 0) {
          setMessages([...base, ...res.data])
        }
      })
      .catch(() => {})
  }, [activeContact])

  useEffect(() => {
    const onMessage = (data) => {
      if (data.room === currentRoom.current) {
        setMessages(prev => [...prev, data])
      }
    }
    const onTyping = () => setIsTyping(true)
    const onStopTyping = () => setIsTyping(false)

    socket.on('receive_message', onMessage)
    socket.on('user_typing', onTyping)
    socket.on('user_stop_typing', onStopTyping)

    return () => {
      socket.off('receive_message', onMessage)
      socket.off('user_typing', onTyping)
      socket.off('user_stop_typing', onStopTyping)
    }
  }, [])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  const sendMessage = async () => {
    if (!input.trim()) return

    const msg = {
      sender: 'me',
      text: input.trim(),
      room: activeContact.room,
      avatar: 'https://randomuser.me/api/portraits/men/1.jpg',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }

    setMessages(prev => [...prev, msg])
    socket.emit('send_message', msg)
    socket.emit('stop_typing', { room: activeContact.room })
    setInput('')
    clearTimeout(typingTimeout.current)

    try {
      await axios.post(`${API}/api/messages`, msg)
    } catch (e) {
      console.error('Failed to save message:', e.message)
    }
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      sendMessage()
    }
  }

  const handleInputChange = (e) => {
    setInput(e.target.value)
    socket.emit('typing', { room: activeContact.room })
    clearTimeout(typingTimeout.current)
    typingTimeout.current = setTimeout(() => {
      socket.emit('stop_typing', { room: activeContact.room })
    }, 1000)
  }

  const clearHistory = async () => {
    try {
      await axios.delete(`${API}/api/messages/${activeContact.room}`)
    } catch (e) {}
    setMessages(dummyMessages[activeContact.room] || [])
  }

  const filteredContacts = contacts.filter(c =>
    c.name.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="app">
      <Sidebar
        contacts={filteredContacts}
        activeContact={activeContact}
        setActiveContact={setActiveContact}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />
      <ChatWindow
        messages={messages}
        input={input}
        setInput={handleInputChange}
        sendMessage={sendMessage}
        handleKeyDown={handleKeyDown}
        bottomRef={bottomRef}
        activeContact={activeContact}
        isTyping={isTyping}
      />
      <ProfilePanel
        contact={activeContact}
        notifications={notifications}
        setNotifications={setNotifications}
        sound={sound}
        setSound={setSound}
        clearHistory={clearHistory}
      />
    </div>
  )
}

export default App
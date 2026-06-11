import { Search, Phone, Video, MoreVertical, Paperclip, Smile, Mic, Send } from 'lucide-react'

function ChatWindow({ messages, loading, input, setInput, sendMessage, handleKeyDown, bottomRef, activeContact, isTyping }) {
  return (
    <div className="chat-window">
      <div className="chat-header">
        <div className="chat-header-left">
          <div className="chat-avatar-wrap">
            <img className="chat-avatar" src={activeContact.avatar} alt={activeContact.name} />
            {activeContact.online && <div className="online-dot" />}
          </div>
          <div className="chat-header-info">
            <h3 className="chat-name">{activeContact.name}</h3>
            <span className="chat-status">
              {activeContact.online ? 'online' : 'offline'}
            </span>
          </div>
        </div>
        <div className="chat-header-right">
          <button className="header-icon-btn"><Search size={17} /></button>
          <button className="header-icon-btn"><Phone size={17} /></button>
          <button className="header-icon-btn"><Video size={17} /></button>
          <button className="header-icon-btn"><MoreVertical size={17} /></button>
        </div>
      </div>

      <div className="messages-container">
        {loading && (
          <div className="empty-chat">
            <div className="typing-dots">
              <span></span><span></span><span></span>
            </div>
          </div>
        )}

        {!loading && messages.length === 0 && (
          <div className="empty-chat">
            <div className="empty-icon">💬</div>
            <p>No messages yet. Say hello!</p>
          </div>
        )}

        {!loading && messages.map((msg, i) => (
          <div
            key={msg._id || i}
            className={`message-row ${msg.sender === 'me' ? 'sent-row' : 'received-row'}`}
          >
            {msg.sender !== 'me' && (
              <img className="msg-avatar" src={msg.avatar} alt="avatar" />
            )}
            <div className={`message-bubble ${msg.sender === 'me' ? 'sent' : 'received'}`}>
              {msg.sender !== 'me' && (
                <span className="msg-sender-name">{msg.sender}</span>
              )}
              <p className="msg-text">{msg.text}</p>
              <div className="msg-meta">
                <span className="msg-time">{msg.timestamp}</span>
                {msg.sender === 'me' && (
                  <span className="msg-ticks">✓✓</span>
                )}
              </div>
            </div>
          </div>
        ))}

        {!loading && isTyping && (
          <div className="message-row received-row">
            <img className="msg-avatar" src={activeContact.avatar} alt="avatar" />
            <div className="message-bubble received typing-bubble">
              <div className="typing-dots">
                <span></span><span></span><span></span>
              </div>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      <div className="chat-input-area">
        <button className="input-icon-btn"><Paperclip size={18} /></button>
        <input
          className="chat-input"
          value={input}
          onChange={setInput}
          onKeyDown={handleKeyDown}
          placeholder="Write a message..."
        />
        <button className="input-icon-btn"><Smile size={18} /></button>
        <button className="input-icon-btn"><Mic size={18} /></button>
        <button className="send-btn" onClick={sendMessage}>
          <Send size={16} />
        </button>
      </div>
    </div>
  )
}

export default ChatWindow
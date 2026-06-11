import { Menu, Settings, Moon, Search, RefreshCw } from 'lucide-react'

function Sidebar({ contacts, activeContact, setActiveContact, searchQuery, setSearchQuery }) {
  return (
    <div className="sidebar">
      <div className="sidebar-icons">
        <button className="icon-btn"><Menu size={18} /></button>
        <div className="sidebar-top-right">
          <button className="icon-btn"><Settings size={18} /></button>
          <button className="icon-btn"><Moon size={18} /></button>
        </div>
      </div>

      <div className="search-wrap">
        <Search size={14} className="search-icon" />
        <input
          className="search-input"
          placeholder="Search messages..."
          value={searchQuery}
          onChange={e => setSearchQuery(e.target.value)}
        />
      </div>

      <div className="contact-list">
        {contacts.map(contact => (
          <div
            key={contact.id}
            className={`contact-item ${activeContact.id === contact.id ? 'active' : ''}`}
            onClick={() => setActiveContact(contact)}
          >
            <div className="contact-avatar-wrap">
              <img className="contact-avatar" src={contact.avatar} alt={contact.name} />
              {contact.online && <div className="online-dot" />}
            </div>
            <div className="contact-info">
              <div className="contact-top">
                <span className="contact-name">{contact.name}</span>
                <span className="contact-time">{contact.time}</span>
              </div>
              <div className="contact-bottom">
                <span className="contact-last">{contact.lastMsg}</span>
                {contact.unread > 0 && (
                  <span className="unread-badge">{contact.unread}</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      <div className="sidebar-bottom">
        <button className="icon-btn"><RefreshCw size={18} /></button>
      </div>
    </div>
  )
}

export default Sidebar
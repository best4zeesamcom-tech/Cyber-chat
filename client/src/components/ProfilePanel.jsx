import {
  Bell, Volume2, Image, FileText, Link,
  Search, Shield, Trash2, LogOut, ChevronRight
} from 'lucide-react'

function ProfilePanel({ contact, notifications, setNotifications, sound, setSound, clearHistory }) {
  const menuItems = [
    { icon: <Image size={16} />,    label: 'Photos & Videos' },
    { icon: <FileText size={16} />, label: 'Files' },
    { icon: <Link size={16} />,     label: 'Links' },
    { icon: <Search size={16} />,   label: 'Search Messages' },
    { icon: <Shield size={16} />,   label: 'Privacy' },
  ]

  return (
    <div className="profile-panel">
      <div className="profile-avatar-wrap">
        <img className="profile-avatar" src={contact.avatar} alt={contact.name} />
        {contact.online && <div className="profile-online-dot" />}
      </div>

      <h2 className="profile-name">{contact.name}</h2>
      <span className="profile-status">{contact.online ? 'online' : 'offline'}</span>
      <span className="profile-username">{contact.username}</span>
      <span className="profile-phone">{contact.phone}</span>

      <div className="profile-section">
        <span className="profile-section-label">Bio</span>
        <p className="profile-bio">{contact.bio}</p>
      </div>

      <div className="profile-toggle-item">
        <div className="toggle-left">
          <Bell size={16} className="toggle-icon" />
          <span className="toggle-label">Notifications</span>
        </div>
        <div
          className={`toggle-switch ${notifications ? 'on' : 'off'}`}
          onClick={() => setNotifications(!notifications)}
        >
          <div className="toggle-thumb" />
        </div>
      </div>

      <div className="profile-toggle-item">
        <div className="toggle-left">
          <Volume2 size={16} className="toggle-icon" />
          <span className="toggle-label">Sound</span>
        </div>
        <div
          className={`toggle-switch ${sound ? 'on' : 'off'}`}
          onClick={() => setSound(!sound)}
        >
          <div className="toggle-thumb" />
        </div>
      </div>

      <div className="profile-section-title">Media, Links & Files</div>

      <div className="profile-menu">
        {menuItems.map((item, i) => (
          <div className="profile-menu-item" key={i}>
            <span className="menu-icon">{item.icon}</span>
            <span>{item.label}</span>
            <ChevronRight size={16} className="menu-arrow" />
          </div>
        ))}
      </div>

      <div className="profile-danger">
        <button className="danger-btn" onClick={clearHistory}>
          <Trash2 size={15} /> Clear History
        </button>
        <button className="danger-btn leave-btn">
          <LogOut size={15} /> Leave Group
        </button>
      </div>
    </div>
  )
}

export default ProfilePanel
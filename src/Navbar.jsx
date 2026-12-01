import { Bell, Command, Menu, UserRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import SearchBar from './SearchBar.jsx'
import ThemeToggle from './ThemeToggle.jsx'
import './styles/navbar.css'
import './styles/navbar.css'

export default function Navbar({ query, onQueryChange, theme, toggleTheme, onMenuClick }) {
  return (
    <header className="topbar">
      <div className="topbar__brand">
        <button className="icon-button topbar__menu" type="button" onClick={onMenuClick} aria-label="Toggle sidebar">
          <Menu size={21} />
        </button>
        <Link className="brand" to="/dashboard" aria-label="Flowdesk dashboard">
          <span className="brand__mark"><Command size={19} strokeWidth={2.5} /></span>
          <span className="brand__name">flowdesk<span>.</span></span>
        </Link>
      </div>

      <div className="topbar__search">
        <SearchBar query={query} onQueryChange={onQueryChange} />
      </div>

      <div className="topbar__actions">
        <Link className="icon-button topbar__notification" to="/notifications" aria-label="Notifications">
          <Bell size={19} />
          <span className="notification-dot" />
        </Link>
        <ThemeToggle theme={theme} onToggle={toggleTheme} />
        <Link className="topbar__login" to="/login">
          <UserRound size={17} /><span>Log in</span>
        </Link>
      </div>
    </header>
  )
}

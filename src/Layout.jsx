import { useState } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Navbar from './Navbar.jsx'
import Sidebar from './Sidebar.jsx'
import './styles/layout.css'

export default function Layout({ theme, toggleTheme }) {
  const [collapsed, setCollapsed] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [query, setQuery] = useState('')
  const location = useLocation()

  const toggleSidebar = () => {
    if (window.matchMedia('(max-width: 760px)').matches) {
      setMobileOpen((open) => !open)
      return
    }
    setCollapsed((value) => !value)
  }

  return (
    <div className={`app-layout${collapsed ? ' has-collapsed-sidebar' : ''}`}>
      <Navbar
        query={query}
        onQueryChange={setQuery}
        theme={theme}
        toggleTheme={toggleTheme}
        onMenuClick={toggleSidebar}
      />
      <Sidebar
        collapsed={collapsed}
        onCollapse={() => {
          if (window.matchMedia('(max-width: 760px)').matches) {
            setMobileOpen(false)
          } else {
            setCollapsed((value) => !value)
          }
        }}
        mobileOpen={mobileOpen}
        onNavigate={() => setMobileOpen(false)}
      />
      <main className="main-content" key={location.pathname}>
        <Outlet context={{ query, darkMode: theme === 'dark', onToggle: toggleTheme }} />
      </main>
    </div>
  )
}

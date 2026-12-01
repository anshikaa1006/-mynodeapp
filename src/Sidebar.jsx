import {
  ChevronsLeft,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { sections } from './navigation.js'
import './styles/sidebar.css'

export default function Sidebar({ collapsed, onCollapse, mobileOpen, onNavigate }) {
  return (
    <>
      <button
        className={`sidebar-backdrop${mobileOpen ? ' is-visible' : ''}`}
        type="button"
        onClick={onNavigate}
        aria-label="Close navigation"
        tabIndex={mobileOpen ? 0 : -1}
      />
      <aside className={`sidebar${collapsed ? ' is-collapsed' : ''}${mobileOpen ? ' is-mobile-open' : ''}`} aria-label="Main navigation">
        <div className="sidebar__label">{!collapsed && 'MENU'}</div>
        <nav className="sidebar__nav">
          {sections.map(({ title, path, icon: Icon, badge }) => (
            <NavLink
              key={path}
              to={path}
              onClick={onNavigate}
              title={collapsed ? title : undefined}
              className={({ isActive }) => `sidebar__link${isActive ? ' is-active' : ''}`}
              end={path === '/dashboard'}
            >
              <span className="sidebar__link-icon"><Icon size={19} strokeWidth={1.8} /></span>
              <span className="sidebar__link-text">{title}</span>
              {!collapsed && badge && <span className="sidebar__badge">{badge}</span>}
            </NavLink>
          ))}
        </nav>
        <div className="sidebar__bottom">
          <div className="sidebar__workspace">
            <span className="workspace-avatar">S</span>
            {!collapsed && (
              <span className="sidebar__workspace-copy">
                <strong>Studio North</strong>
                <small>Free workspace</small>
              </span>
            )}
          </div>
          <button className="sidebar__collapse" type="button" onClick={onCollapse} aria-label={mobileOpen ? 'Close navigation' : collapsed ? 'Expand sidebar' : 'Collapse sidebar'}>
            <ChevronsLeft size={17} />
            {!collapsed && <span>Collapse menu</span>}
          </button>
        </div>
      </aside>
    </>
  )
}

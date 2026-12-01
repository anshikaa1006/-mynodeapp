import './styles/card.css'

export default function Card({ name, darkMode, onToggle }) {
  return (
    <div className={`profile-card${darkMode ? ' profile-card--dark' : ''}`}>
      <p className="profile-card__eyebrow">PROFILE CARD</p>
      <span className="profile-card__label">Name</span>
      <h1 className="profile-card__name">{name}</h1>
      <hr className="profile-card__divider" />
      <div className="profile-card__theme">
        <span>Dark Mode</span>
        <button
          className="profile-card__toggle"
          type="button"
          onClick={onToggle}
          aria-pressed={darkMode}
          aria-label={`Dark mode ${darkMode ? 'on' : 'off'}. Click to turn it ${darkMode ? 'off' : 'on'}.`}
        >
          {darkMode ? 'ON' : 'OFF'}
        </button>
      </div>
    </div>
  )
}

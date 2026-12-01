import { useState } from 'react'
import { ArrowLeft, ArrowRight, Eye, EyeOff, LockKeyhole, Mail } from 'lucide-react'
import { Link } from 'react-router-dom'
import ThemeToggle from './ThemeToggle.jsx'
import './styles/login.css'

export default function Login({ theme, toggleTheme }) {
  const [passwordVisible, setPasswordVisible] = useState(false)
  const [message, setMessage] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    setMessage('You’re signed in for this demo. Connect your authentication service when you’re ready.')
  }

  return (
    <main className="login-page">
      <header className="login-topbar">
        <Link className="brand" to="/dashboard" aria-label="Flowdesk home">
          <span className="brand__mark"><span className="brand__symbol">f</span></span>
          <span className="brand__name">flowdesk<span>.</span></span>
        </Link>
        <ThemeToggle theme={theme} onToggle={toggleTheme} />
      </header>
      <div className="login-content">
        <Link className="login-back" to="/dashboard"><ArrowLeft size={15} /> Back to dashboard</Link>
        <div className="login-card">
          <div className="login-card__mark"><span className="brand__symbol">f</span></div>
          <p className="eyebrow">WELCOME BACK</p>
          <h1>Sign in to your account</h1>
          <p className="login-card__intro">Pick up right where you left off.</p>
          <form className="login-form" onSubmit={handleSubmit}>
            <label htmlFor="email">Email address</label>
            <div className="login-input">
              <Mail size={17} aria-hidden="true" />
              <input id="email" name="email" type="email" placeholder="you@company.com" autoComplete="email" required />
            </div>
            <div className="login-form__password-label">
              <label htmlFor="password">Password</label>
              <button type="button" className="forgot-link" onClick={() => setMessage('Password reset is available once your account service is connected.')}>Forgot password?</button>
            </div>
            <div className="login-input">
              <LockKeyhole size={17} aria-hidden="true" />
              <input id="password" name="password" type={passwordVisible ? 'text' : 'password'} placeholder="Enter your password" autoComplete="current-password" minLength="8" required />
              <button className="password-toggle" type="button" onClick={() => setPasswordVisible((visible) => !visible)} aria-label={passwordVisible ? 'Hide password' : 'Show password'}>
                {passwordVisible ? <EyeOff size={17} /> : <Eye size={17} />}
              </button>
            </div>
            <label className="remember-me"><input type="checkbox" name="remember" /> <span>Remember me for 30 days</span></label>
            <button className="login-submit" type="submit">Sign in <ArrowRight size={17} /></button>
            {message && <p className="login-message" role="status">{message}</p>}
          </form>
          <p className="login-signup">New to Flowdesk? <button type="button" onClick={() => setMessage('Your workspace administrator can invite you to Flowdesk.')}>Ask your team for an invite</button></p>
        </div>
        <p className="login-footnote">By continuing, you agree to our <a href="#terms">Terms of Service</a> and <a href="#privacy">Privacy Policy</a>.</p>
      </div>
    </main>
  )
}

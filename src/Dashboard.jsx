import { useOutletContext } from 'react-router-dom'
import Card from './Card.jsx'
import './styles/dashboard.css'

export default function Dashboard() {
  const { darkMode, onToggle } = useOutletContext()

  return (
    <section className="dashboard">
      <Card name="Anshika Attri" darkMode={darkMode} onToggle={onToggle} />
    </section>
  )
}

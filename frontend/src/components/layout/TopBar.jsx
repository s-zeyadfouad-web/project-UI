import { useLocation } from 'react-router-dom'
import { getSession } from '../../utils/auth'

const titles = {
  '/dashboard': 'Dashboard',
  '/exercises': 'Exercise Library',
  '/routines': 'My Routines',
  '/routines/new': 'Routine Builder',
  '/workout': 'Active Workout',
  '/history': 'Workout History',
}

export default function TopBar() {
  const { pathname } = useLocation()
  const title = titles[pathname] ?? (pathname.startsWith('/exercises/') ? 'Exercise Details' : pathname.endsWith('/edit') ? 'Edit Routine' : 'Page')
  const today = new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

  return (
    <div className="mb-6 flex items-center justify-between text-xs uppercase tracking-widest text-brandMuted">
      <span>Workspace / {title}</span>
      <span className="normal-case tracking-normal">{today} · {getSession()?.name ?? 'Guest'}</span>
    </div>
  )
}
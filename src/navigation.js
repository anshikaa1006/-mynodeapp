import {
  Bell,
  CircleHelp,
  Grid2X2,
  House,
  Layers3,
  Settings,
  UserRound,
} from 'lucide-react'

export const sections = [
  { title: 'Dashboard', path: '/dashboard', pathName: 'dashboard', description: 'A clear view of your team’s work and progress.', icon: Grid2X2 },
  { title: 'Home', path: '/home', pathName: 'home', description: 'Your personal workspace at a glance.', icon: House },
  { title: 'Profile', path: '/profile', pathName: 'profile', description: 'Manage your profile and personal preferences.', icon: UserRound },
  { title: 'Services', path: '/services', pathName: 'services', description: 'Explore the tools and services in your workspace.', icon: Layers3 },
  { title: 'Notifications', path: '/notifications', pathName: 'notifications', description: 'Stay up to date with what’s happening.', icon: Bell, badge: '3' },
  { title: 'Settings', path: '/settings', pathName: 'settings', description: 'Adjust your workspace settings.', icon: Settings },
  { title: 'Help & Support', path: '/help', pathName: 'help', description: 'Find answers and get help when you need it.', icon: CircleHelp },
]

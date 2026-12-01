// import { useEffect, useState } from 'react'
// import { BrowserRouter, Navigate, Route, Routes, useLocation, useOutletContext } from 'react-router-dom'
// import Dashboard from './Dashboard.jsx'
// import Layout from './Layout.jsx'
// import Login from './Login.jsx'
// import { sections } from './navigation.js'
// import './styles/section-page.css'

// function SectionPage() {
//   const { query } = useOutletContext()
//   const { pathname } = useLocation()
//   const { title, description, icon: Icon } = sections.find(
//     (section) => section.path === pathname,
//   ) ?? sections[0]

//   return (
//     <section className="section-page">
//       <div className="section-page__heading">
//         <div className="section-page__icon"><Icon size={22} /></div>
//         <div>
//           <p className="eyebrow">WORKSPACE</p>
//           <h1>{title}</h1>
//           <p>{description}</p>
//         </div>
//       </div>
//       <div className="section-empty">
//         <span className="section-empty__icon"><Icon size={22} /></span>
//         <h2>{query ? `No results for "${query}"` : `${title} is ready for you`}</h2>
//         <p>{query ? 'Try another search to explore your workspace.' : 'Your workspace is all set. New updates will appear here.'}</p>
//       </div>
//     </section>
//   )
// }

// function AppRoutes({ theme, toggleTheme }) {
//   return (
//     <Routes>
//       <Route path="/login" element={<Login theme={theme} toggleTheme={toggleTheme} />} />
//       <Route element={<Layout theme={theme} toggleTheme={toggleTheme} />}>
//         <Route index element={<Navigate to="/dashboard" replace />} />
//         <Route path="/dashboard" element={<Dashboard />} />
//         {sections.slice(1).map(({ pathName }) => (
//           <Route key={pathName} path={pathName} element={<SectionPage />} />
//         ))}
//         <Route path="*" element={<Navigate to="/dashboard" replace />} />
//       </Route>
//     </Routes>
//   )
// }

// export default function App() {
//   const [theme, setTheme] = useState(() => {
//     try {
//       const savedTheme = localStorage.getItem('flowdesk-theme')
//       return savedTheme === 'light' ? 'light' : 'dark'
//     } catch {
//       return 'dark'
//     }
//   })

//   useEffect(() => {
//     try {
//       localStorage.setItem('flowdesk-theme', theme)
//     } catch {
//       // The app remains usable when browser storage is unavailable.
//     }
//   }, [theme])

//   const toggleTheme = () => setTheme((current) => current === 'light' ? 'dark' : 'light')

//   return (
//     <div className="theme-root" data-theme={theme}>
//       <BrowserRouter>
//         <AppRoutes theme={theme} toggleTheme={toggleTheme} />
//       </BrowserRouter>
//     </div>
//   )
// }

import { useEffect, useState } from 'react'

import { LoginPage } from './pages/LoginPage'
import { DashboardPage } from './pages/DashboardPage'
import { HistoryPage } from './pages/HistoryPage'
import { SettingsPage } from './pages/SettingsPage'
import { RegisterPage } from './pages/RegisterPage'
import { AuthProvider, useAuth } from './hooks/useAuth'

const publicPages = ['login', 'register']
const privatePages = ['dashboard', 'history', 'settings']

function AppRoutes() {
  const { isAuthenticated, isLoading } = useAuth()
  const [activePage, setActivePage] = useState(window.location.hash.replace('#', '') || 'login')

  useEffect(() => {
    const onHashChange = () => setActivePage(window.location.hash.replace('#', '') || 'login')

    window.addEventListener('hashchange', onHashChange)
    return () => window.removeEventListener('hashchange', onHashChange)
  }, [])

  useEffect(() => {
    if (isLoading) {
      return
    }

    if (!isAuthenticated && privatePages.includes(activePage)) {
      window.location.hash = 'login'
    }

    if (isAuthenticated && publicPages.includes(activePage)) {
      window.location.hash = 'dashboard'
    }
  }, [activePage, isAuthenticated, isLoading])

  if (isLoading) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background text-on-surface">
        <p className="text-body-base text-on-surface-variant">Loading...</p>
      </main>
    )
  }

  const pages = {
    login: <LoginPage />,
    register: <RegisterPage />,
    dashboard: <DashboardPage />,
    history: <HistoryPage />,
    settings: <SettingsPage />,
  }

  const fallbackPage = isAuthenticated ? 'dashboard' : 'login'

  return <div className="min-h-screen">{pages[activePage] ?? pages[fallbackPage]}</div>
}

function App() {
  return (
    <AuthProvider>
      <AppRoutes />
    </AuthProvider>
  )
}

export default App

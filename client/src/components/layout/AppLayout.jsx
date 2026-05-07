import { Sidebar } from './Sidebar'
import { Button } from '../ui/Button'
import { useAuth } from '../../hooks/useAuth'

export function AppLayout({ children }) {
  const { logout } = useAuth()

  return (
    <div className="flex min-h-screen flex-col bg-background text-on-surface lg:flex-row">
      <Sidebar />
      <div className="flex min-h-0 flex-1 flex-col">
        <main className="min-w-0 flex-1 p-4 sm:p-6 lg:p-container-padding">
          <div className="mb-4 flex justify-end sm:mb-6">
            <Button
              variant="secondary"
              className="px-3 py-2 text-body-sm"
              onClick={logout}
            >
              Logout
            </Button>
          </div>
          {children}
        </main>
      </div>
    </div>
  )
}

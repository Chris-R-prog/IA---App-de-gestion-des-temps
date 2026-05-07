import { Card } from '../ui/Card'

export function AuthLayout({ title, subtitle, children, footer }) {
  return (
    <main className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="w-full max-w-md space-y-6">
        <header className="space-y-2 text-center">
          <p className="text-body-sm font-semibold uppercase tracking-wide text-primary">Time Tracker</p>
          <h1 className="text-h2 text-on-surface">{title}</h1>
          <p className="text-body-base text-on-surface-variant">{subtitle}</p>
        </header>

        <Card className="space-y-4">{children}</Card>

        {footer && <div className="text-center text-body-sm text-on-surface-variant">{footer}</div>}
      </div>
    </main>
  )
}

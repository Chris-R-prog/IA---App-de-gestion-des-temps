import { cn } from '../../lib/cn'

export function Card({ className, children, ...props }) {
  return (
    <section
      className={cn('rounded border border-outline-variant bg-white p-4 shadow-card sm:p-6', className)}
      {...props}
    >
      {children}
    </section>
  )
}

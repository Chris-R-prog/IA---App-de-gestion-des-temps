import { cn } from '../../lib/cn'

export function Input({ label, error, className, id, ...props }) {
  const inputId = id ?? label?.toLowerCase().replace(/\s+/g, '-')

  return (
    <div className="flex w-full flex-col gap-2">
      {label && (
        <label htmlFor={inputId} className="text-body-sm font-medium text-on-surface">
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={cn(
          'w-full rounded-md border border-outline-variant bg-surface-container-lowest px-3 py-2 text-body-base text-on-surface outline-none transition-shadow placeholder:text-on-surface-variant/45 focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:bg-surface-container-low',
          error && 'border-error focus:border-error focus:ring-error/20',
          className,
        )}
        {...props}
      />
      {error && <p className="text-body-sm text-error">{error}</p>}
    </div>
  )
}

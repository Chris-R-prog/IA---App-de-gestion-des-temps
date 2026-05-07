import { cn } from '../../lib/cn'

const variantStyles = {
  primary: 'bg-primary text-on-primary hover:bg-primary-container focus-visible:ring-primary',
  secondary:
    'bg-surface-container-lowest text-on-surface border border-outline-variant hover:bg-surface-container-low focus-visible:ring-primary',
  ghost: 'bg-transparent text-on-surface hover:bg-surface-container-low focus-visible:ring-primary',
  danger: 'bg-error text-white hover:opacity-90 focus-visible:ring-error',
}

export function Button({
  children,
  variant = 'primary',
  loading = false,
  disabled = false,
  className,
  type = 'button',
  ...props
}) {
  const isDisabled = disabled || loading

  return (
    <button
      type={type}
      disabled={isDisabled}
      className={cn(
        'inline-flex items-center justify-center rounded-md px-4 py-2 text-body-base font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50',
        variantStyles[variant],
        className,
      )}
      {...props}
    >
      {loading ? 'Loading...' : children}
    </button>
  )
}

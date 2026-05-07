import { cn } from '../../lib/cn'

export function Select({ label, options = [], className, id, ...props }) {
  const selectId = id ?? label?.toLowerCase().replace(/\s+/g, '-')

  return (
    <div className="flex w-full flex-col gap-2">
      {label && (
        <label htmlFor={selectId} className="text-body-sm font-medium text-on-surface">
          {label}
        </label>
      )}
      <select
        id={selectId}
        className={cn(
          'w-full rounded-md border border-outline-variant bg-surface-container-lowest px-3 py-2 text-body-base text-on-surface outline-none transition-shadow focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:bg-surface-container-low',
          className,
        )}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}

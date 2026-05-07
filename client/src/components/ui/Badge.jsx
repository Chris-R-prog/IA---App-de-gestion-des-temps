import { cn } from '../../lib/cn'

const badgeStyles = {
  development: 'bg-indigo-100 text-indigo-700',
  web: 'bg-sky-100 text-sky-700',
  communication: 'bg-violet-100 text-violet-700',
  inactivity: 'bg-amber-100 text-amber-700',
  other: 'bg-teal-100 text-teal-700',
  success: 'bg-green-100 text-green-700',
  neutral: 'bg-surface-container text-on-surface-variant',
}

function hexToRgb(hexColor) {
  const normalized = hexColor?.replace('#', '')

  if (!normalized || !/^[0-9a-fA-F]{6}$/.test(normalized)) {
    return null
  }

  return {
    r: parseInt(normalized.slice(0, 2), 16),
    g: parseInt(normalized.slice(2, 4), 16),
    b: parseInt(normalized.slice(4, 6), 16),
  }
}

function getCategoryColorStyle(color) {
  const rgb = hexToRgb(color)

  if (!rgb) {
    return undefined
  }

  return {
    backgroundColor: `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, 0.14)`,
    color,
  }
}

export function Badge({ variant = 'neutral', color, className, children }) {
  return (
    <span
      style={getCategoryColorStyle(color)}
      className={cn(
        'inline-flex items-center rounded-full px-2.5 py-1 text-label-caps',
        color ? undefined : badgeStyles[variant],
        className,
      )}
    >
      {children}
    </span>
  )
}

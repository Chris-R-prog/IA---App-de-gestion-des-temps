export function CategorySelector({ categories, activeCategoryId, onChange, disabled = false }) {
  return (
    <div className="space-y-2">
      <p className="text-body-sm font-medium text-on-surface">Active category</p>
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => {
          const isActive = String(activeCategoryId) === String(category.id)
          const color = category.color || '#14b8a6'

          return (
            <button
              key={category.id}
              type="button"
              disabled={disabled}
              onClick={() => onChange(category.id)}
              className="inline-flex items-center gap-2 rounded-md border px-3 py-2 text-body-sm font-medium transition-colors disabled:cursor-not-allowed disabled:opacity-50"
              style={{
                borderColor: isActive ? color : '#c7c4d8',
                backgroundColor: isActive ? color : 'transparent',
                color: isActive ? '#ffffff' : 'inherit',
              }}
            >
              <span
                className="h-2.5 w-2.5 rounded-full"
                style={{ backgroundColor: isActive ? '#ffffff' : color }}
              />
              {category.label}
            </button>
          )
        })}
      </div>
    </div>
  )
}

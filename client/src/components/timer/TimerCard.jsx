import { Badge } from '../ui/Badge'
import { Card } from '../ui/Card'
import { CategorySelector } from './CategorySelector'
import { TimerControls } from './TimerControls'
import { formatTime } from '../../utils/formatTime'

const statusLabels = {
  idle: 'Not started',
  running: 'Running',
  paused: 'Paused',
}

export function TimerCard({
  timer,
  categories,
  hasClient,
  hasProject,
  hasCategory = true,
  onCategoryChange,
  onStop,
  isSavingSession = false,
  children,
}) {
  const canStart = hasClient && hasProject && hasCategory
  const missingMessage = !hasClient
    ? 'Select or create a client before starting the timer.'
    : !hasProject
      ? 'Select or create a project before starting the timer.'
      : !hasCategory
        ? 'Load or select a category before starting the timer.'
        : ''

  return (
    <Card className="space-y-4">
      <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(240px,320px)] xl:grid-cols-[minmax(0,1fr)_minmax(280px,360px)] md:items-start">
        <div className="space-y-4">
          <p className="text-body-sm text-on-surface-variant">Current Session</p>
          <p className="text-h1">{formatTime(timer.elapsedSeconds)}</p>
          <div className="flex flex-wrap items-center gap-3">
            <Badge variant={timer.status === 'running' ? 'success' : 'neutral'}>
              {statusLabels[timer.status]}
            </Badge>
            <TimerControls
              status={timer.status}
              canStart={canStart}
              onStart={timer.startTimer}
              onPause={timer.pauseTimer}
              onResume={timer.resumeTimer}
              onStop={onStop}
              isStopping={isSavingSession}
            />
          </div>
        </div>

        <div className="min-w-0 space-y-4">
          {children}
        </div>
      </div>

      {timer.lastSavedSession && timer.status === 'idle' && (
        <div className="space-y-3 rounded-md border border-outline-variant bg-surface-container-lowest p-4">
          <div>
            <p className="text-body-base font-medium text-on-surface">Last session summary</p>
            <p className="text-body-sm text-on-surface-variant">
              Total time: {formatTime(timer.lastSavedSession.totalSeconds)}
            </p>
            {timer.lastSavedSession.client && (
              <p className="text-body-sm text-on-surface-variant">
                Client: {timer.lastSavedSession.client.name}
              </p>
            )}
            {timer.lastSavedSession.project && (
              <p className="text-body-sm text-on-surface-variant">
                Project: {timer.lastSavedSession.project.name}
              </p>
            )}
          </div>

          <div className="space-y-2">
            {categories.map((category) => {
              const duration = timer.lastSavedSession.timeEntries?.find(
                (entry) => String(entry.categoryId) === String(category.id),
              )?.durationSeconds

              if (!duration) {
                return null
              }

              return (
                <div key={category.id} className="flex items-center justify-between gap-3 text-body-sm">
                  <span className="flex items-center gap-2 text-on-surface-variant">
                    <span
                      className="h-2.5 w-2.5 rounded-full"
                      style={{ backgroundColor: category.color || '#14b8a6' }}
                    />
                    {category.label}
                  </span>
                  <span className="font-medium text-on-surface">{formatTime(duration)}</span>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {!canStart && <p className="text-body-sm text-error">{missingMessage}</p>}

      <CategorySelector
        categories={categories}
        activeCategoryId={timer.activeCategoryId}
        onChange={onCategoryChange || timer.changeCategory}
        disabled={categories.length === 0}
      />
    </Card>
  )
}

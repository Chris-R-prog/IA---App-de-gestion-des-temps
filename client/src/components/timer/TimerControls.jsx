import { Button } from '../ui/Button'

export function TimerControls({
  status,
  canStart,
  onStart,
  onPause,
  onResume,
  onStop,
  isStopping = false,
}) {
  if (status === 'running') {
    return (
      <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto sm:gap-3">
        <Button className="flex-1 sm:flex-none" variant="secondary" onClick={onPause}>Pause</Button>
        <Button className="flex-1 sm:flex-none" variant="ghost" loading={isStopping} onClick={onStop}>Stop</Button>
      </div>
    )
  }

  if (status === 'paused') {
    return (
      <div className="flex w-full flex-wrap items-center gap-2 sm:w-auto sm:gap-3">
        <Button className="flex-1 sm:flex-none" onClick={onResume}>Resume</Button>
        <Button className="flex-1 sm:flex-none" variant="ghost" loading={isStopping} onClick={onStop}>Stop</Button>
      </div>
    )
  }

  return (
    <Button className="w-full sm:w-auto" disabled={!canStart} onClick={onStart}>
      Start
    </Button>
  )
}

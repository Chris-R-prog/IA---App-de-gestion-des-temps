export function formatTime(seconds = 0) {
  const safeSeconds = Math.max(0, Math.floor(seconds))
  const hrs = String(Math.floor(safeSeconds / 3600)).padStart(2, '0')
  const mins = String(Math.floor((safeSeconds % 3600) / 60)).padStart(2, '0')
  const secs = String(safeSeconds % 60).padStart(2, '0')
  return `${hrs}:${mins}:${secs}`
}

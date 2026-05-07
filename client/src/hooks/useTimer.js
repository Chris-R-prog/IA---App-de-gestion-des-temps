import { useCallback, useEffect, useState } from 'react'

export function useTimer(initialCategoryId = '') {
  const [status, setStatus] = useState('idle')
  const [elapsedSeconds, setElapsedSeconds] = useState(0)
  const [startedAt, setStartedAt] = useState(null)
  const [pausedAt, setPausedAt] = useState(null)
  const [activeCategoryId, setActiveCategoryId] = useState(initialCategoryId)
  const [categoryDurations, setCategoryDurations] = useState({})
  const [lastSavedSession, setLastSavedSession] = useState(null)
  const [savedSessions, setSavedSessions] = useState([])

  useEffect(() => {
    if (status !== 'running') {
      return undefined
    }

    const intervalId = window.setInterval(() => {
      setElapsedSeconds((seconds) => seconds + 1)

      if (activeCategoryId) {
        setCategoryDurations((durations) => ({
          ...durations,
          [activeCategoryId]: (durations[activeCategoryId] || 0) + 1,
        }))
      }
    }, 1000)

    return () => window.clearInterval(intervalId)
  }, [activeCategoryId, status])

  const startTimer = useCallback(() => {
    const now = new Date().toISOString()

    setStatus('running')
    setElapsedSeconds(0)
    setStartedAt(now)
    setPausedAt(null)
    setCategoryDurations({})
  }, [])

  const pauseTimer = useCallback(() => {
    setStatus((currentStatus) => {
      if (currentStatus !== 'running') {
        return currentStatus
      }

      setPausedAt(new Date().toISOString())
      return 'paused'
    })
  }, [])

  const resumeTimer = useCallback(() => {
    setStatus((currentStatus) => {
      if (currentStatus !== 'paused') {
        return currentStatus
      }

      setPausedAt(null)
      return 'running'
    })
  }, [])

  const saveStoppedSession = useCallback((savedSession) => {
    setLastSavedSession(savedSession)
    setSavedSessions((sessions) => [savedSession, ...sessions])
    setStatus('idle')
    setElapsedSeconds(0)
    setStartedAt(null)
    setPausedAt(null)
    setCategoryDurations({})
  }, [])

  const saveAndRestartTimer = useCallback((savedSession) => {
    const now = new Date().toISOString()

    if (savedSession) {
      setLastSavedSession(savedSession)
      setSavedSessions((sessions) => [savedSession, ...sessions])
    }

    setStatus('running')
    setElapsedSeconds(0)
    setStartedAt(now)
    setPausedAt(null)
    setCategoryDurations({})
  }, [])

  const changeCategory = useCallback((categoryId) => {
    setActiveCategoryId(categoryId)
  }, [])

  return {
    status,
    elapsedSeconds,
    startedAt,
    pausedAt,
    activeCategoryId,
    categoryDurations,
    lastSavedSession,
    savedSessions,
    startTimer,
    pauseTimer,
    resumeTimer,
    saveStoppedSession,
    saveAndRestartTimer,
    changeCategory,
  }
}

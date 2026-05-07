import { useCallback, useEffect, useState } from 'react'

import { categoryService } from '../services/categoryService'

export function useCategories() {
  const [categories, setCategories] = useState([])
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  const refreshCategories = useCallback(async () => {
    setIsLoading(true)
    setError('')

    try {
      const nextCategories = await categoryService.listCategories()
      setCategories(nextCategories)

      if (nextCategories.length === 0) {
        setError('No categories available')
      }
    } catch (apiError) {
      setError(apiError.message || 'Unable to load categories')
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    const timeoutId = window.setTimeout(refreshCategories, 0)

    return () => window.clearTimeout(timeoutId)
  }, [refreshCategories])

  return {
    categories,
    isLoading,
    error,
    refreshCategories,
  }
}

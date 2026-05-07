import { useCallback, useEffect, useState } from 'react'

import { projectService } from '../services/projectService'

export function useProjects(selectedClientId) {
  const [projects, setProjects] = useState([])
  const [selectedProjectId, setSelectedProjectId] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const refreshProjects = useCallback(async () => {
    setSelectedProjectId('')

    if (!selectedClientId) {
      setProjects([])
      setIsLoading(false)
      setError('')
      return
    }

    setIsLoading(true)
    setError('')

    try {
      const nextProjects = await projectService.listProjects(selectedClientId)
      setProjects(nextProjects)
    } catch (apiError) {
      setError(apiError.message || 'Unable to load projects')
      setProjects([])
    } finally {
      setIsLoading(false)
    }
  }, [selectedClientId])

  useEffect(() => {
    const timeoutId = window.setTimeout(refreshProjects, 0)

    return () => window.clearTimeout(timeoutId)
  }, [refreshProjects])

  const createProject = useCallback(
    async (payload) => {
      setError('')

      const project = await projectService.createProject({
        ...payload,
        clientId: Number(selectedClientId),
      })

      setProjects((currentProjects) => [project, ...currentProjects])
      setSelectedProjectId(String(project.id))

      return project
    },
    [selectedClientId],
  )

  const updateProject = useCallback(async (projectId, payload) => {
    setError('')

    const project = await projectService.updateProject(projectId, payload)

    setProjects((currentProjects) => currentProjects.map((item) => (item.id === project.id ? project : item)))

    return project
  }, [])

  const deleteProject = useCallback(async (projectId) => {
    setError('')

    await projectService.deleteProject(projectId)

    setProjects((currentProjects) => {
      const nextProjects = currentProjects.filter((project) => String(project.id) !== String(projectId))

      setSelectedProjectId((currentProjectId) => {
        if (String(currentProjectId) !== String(projectId)) {
          return currentProjectId
        }

        return ''
      })

      return nextProjects
    })
  }, [])

  return {
    projects,
    isLoading,
    error,
    selectedProjectId,
    setSelectedProjectId,
    createProject,
    updateProject,
    deleteProject,
    refreshProjects,
  }
}

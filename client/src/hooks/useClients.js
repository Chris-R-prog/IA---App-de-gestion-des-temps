import { useCallback, useEffect, useState } from 'react'

import { clientService } from '../services/clientService'

export function useClients() {
  const [clients, setClients] = useState([])
  const [selectedClientId, setSelectedClientId] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState('')

  const refreshClients = useCallback(async () => {
    setIsLoading(true)
    setError('')

    try {
      const nextClients = await clientService.listClients()
      setClients(nextClients)

      setSelectedClientId((currentClientId) => {
        if (!currentClientId) {
          return nextClients[0]?.id ? String(nextClients[0].id) : ''
        }

        return nextClients.some((client) => String(client.id) === String(currentClientId)) ? currentClientId : ''
      })
    } catch (apiError) {
      setError(apiError.message || 'Unable to load clients')
    } finally {
      setIsLoading(false)
    }
  }, [])

  useEffect(() => {
    const timeoutId = window.setTimeout(refreshClients, 0)

    return () => window.clearTimeout(timeoutId)
  }, [refreshClients])

  const createClient = useCallback(async (payload) => {
    setError('')

    const client = await clientService.createClient(payload)

    setClients((currentClients) => [client, ...currentClients])
    setSelectedClientId(String(client.id))

    return client
  }, [])

  const updateClient = useCallback(async (clientId, payload) => {
    setError('')

    const client = await clientService.updateClient(clientId, payload)

    setClients((currentClients) => currentClients.map((item) => (item.id === client.id ? client : item)))

    return client
  }, [])

  const deleteClient = useCallback(async (clientId) => {
    setError('')

    await clientService.deleteClient(clientId)

    setClients((currentClients) => {
      const nextClients = currentClients.filter((client) => String(client.id) !== String(clientId))

      setSelectedClientId((currentClientId) => {
        if (String(currentClientId) !== String(clientId)) {
          return currentClientId
        }

        return nextClients[0]?.id ? String(nextClients[0].id) : ''
      })

      return nextClients
    })
  }, [])

  return {
    clients,
    isLoading,
    error,
    selectedClientId,
    setSelectedClientId,
    createClient,
    updateClient,
    deleteClient,
    refreshClients,
  }
}

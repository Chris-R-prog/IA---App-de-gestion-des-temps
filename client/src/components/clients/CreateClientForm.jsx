import { useState } from 'react'

import { Button } from '../ui/Button'
import { Input } from '../ui/Input'

export function CreateClientForm({ onCreate }) {
  const [name, setName] = useState('')
  const [hourlyRate, setHourlyRate] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (name.trim().length < 2) {
      setError('Client name must be at least 2 characters')
      return
    }

    const parsedHourlyRate = hourlyRate === '' ? undefined : Number(hourlyRate)

    if (parsedHourlyRate !== undefined && (Number.isNaN(parsedHourlyRate) || parsedHourlyRate < 0)) {
      setError('Hourly rate must be 0 or more')
      return
    }

    setIsSubmitting(true)

    try {
      await onCreate({
        name: name.trim(),
        hourlyRate: parsedHourlyRate,
      })

      setName('')
      setHourlyRate('')
    } catch (apiError) {
      setError(apiError.message || 'Unable to create client')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form className="space-y-3" onSubmit={handleSubmit}>
      <Input
        label="Client name"
        placeholder="Acme Studio"
        value={name}
        onChange={(event) => setName(event.target.value)}
      />
      <Input
        label="Hourly rate"
        type="number"
        min="0"
        step="0.01"
        placeholder="75"
        value={hourlyRate}
        onChange={(event) => setHourlyRate(event.target.value)}
      />
      {error && <p className="text-body-sm text-error">{error}</p>}
      <Button type="submit" className="w-full" loading={isSubmitting}>
        Create client
      </Button>
    </form>
  )
}

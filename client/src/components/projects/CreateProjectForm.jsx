import { useState } from 'react'

import { Button } from '../ui/Button'
import { Input } from '../ui/Input'

export function CreateProjectForm({ disabled = false, onCreate }) {
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (disabled) {
      setError('Select a client before creating a project')
      return
    }

    if (name.trim().length < 2) {
      setError('Project name must be at least 2 characters')
      return
    }

    setIsSubmitting(true)

    try {
      await onCreate({
        name: name.trim(),
        description: description.trim() || undefined,
      })

      setName('')
      setDescription('')
    } catch (apiError) {
      setError(apiError.message || 'Unable to create project')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <form className="space-y-3" onSubmit={handleSubmit}>
      <Input
        label="Project name"
        placeholder="Website redesign"
        value={name}
        onChange={(event) => setName(event.target.value)}
        disabled={disabled}
      />
      <Input
        label="Description"
        placeholder="Optional"
        value={description}
        onChange={(event) => setDescription(event.target.value)}
        disabled={disabled}
      />
      {error && <p className="text-body-sm text-error">{error}</p>}
      <Button type="submit" className="w-full" loading={isSubmitting} disabled={disabled}>
        Create project
      </Button>
    </form>
  )
}

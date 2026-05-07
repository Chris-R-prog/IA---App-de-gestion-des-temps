import { useState } from 'react'

import { AuthLayout } from '../components/layout/AuthLayout'
import { Button } from '../components/ui/Button'
import { Input } from '../components/ui/Input'
import { useAuth } from '../hooks/useAuth'

export function RegisterPage() {
  const { register } = useAuth()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [error, setError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event) {
    event.preventDefault()
    setError('')

    if (password.length < 8) {
      setError('Password must be at least 8 characters long')
      return
    }

    if (password !== confirmPassword) {
      setError('Passwords do not match')
      return
    }

    setIsSubmitting(true)

    try {
      await register(email, password)
      window.location.hash = 'dashboard'
    } catch (apiError) {
      setError(apiError.message || 'Unable to create account')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <AuthLayout
      title="Create an account"
      subtitle="Start tracking project time and productivity."
      footer={
        <>
          Already have an account? <a className="font-medium text-primary" href="#login">Sign in</a>
        </>
      }
    >
      <form className="space-y-4" onSubmit={handleSubmit}>
        <Input
          type="email"
          label="Email"
          placeholder="name@company.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          autoComplete="email"
          required
        />
        <Input
          type="password"
          label="Password"
          placeholder="Create a password"
          value={password}
          onChange={(event) => setPassword(event.target.value)}
          autoComplete="new-password"
          required
        />
        <Input
          type="password"
          label="Confirm password"
          placeholder="Confirm password"
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          autoComplete="new-password"
          required
        />
        {error && <p className="text-body-sm text-error">{error}</p>}
        <Button type="submit" className="w-full" loading={isSubmitting}>
          Create Account
        </Button>
      </form>
    </AuthLayout>
  )
}

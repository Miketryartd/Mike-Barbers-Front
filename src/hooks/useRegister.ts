import { useState } from 'react'
import type { FormEvent } from 'react'
import { useNavigate } from 'react-router'
import { ApiError } from '../lib/apiClient'
import { register } from '../services/authService'
import type { FieldErrors } from '../types/api'
import type { RegisterData } from '../types/user'
import { useForm } from './useForm'

export function useRegister() {
  const nav = useNavigate()

  const { values, handleChange } = useForm<RegisterData>({
    name: '',
    email: '',
    password: '',
  })

  const [errors, setErrors] = useState<FieldErrors<RegisterData>>({})
  const [serverError, setServerError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setLoading(true)
    setErrors({})
    setServerError('')

    try {
      await register(values)
      nav('/login')
    } catch (err) {
      if (err instanceof ApiError && err.status === 422) {
        setErrors(err.errors)
      } else if (err instanceof ApiError) {
        setServerError(err.message)
      } else {
        setServerError('Could not reach the server')
      }
    } finally {
      setLoading(false)
    }
  }

  return { values, errors, serverError, loading, handleChange, handleSubmit }
}
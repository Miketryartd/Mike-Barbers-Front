import {  useNavigate } from "react-router";
import { useForm } from "./useForm";
import type{ LoginData } from "../types/user";
import type { FieldErrors } from "../types/api";
import { useState, type FormEvent } from "react";
import { login } from "../services/authService";
import { ApiError } from "../lib/apiClient";


export default function useLogin(){
    const nav = useNavigate();
      const { values, handleChange } = useForm<LoginData>({
        email: '',
        password: '',
      })
    
      const [errors, setErrors] = useState<FieldErrors<LoginData>>({})
      const [serverError, setServerError] = useState('')
      const [loading, setLoading] = useState(false)
    
      async function handleSubmit(e: FormEvent<HTMLFormElement>) {
        e.preventDefault()
        setLoading(true)
        setErrors({})
        setServerError('')
    
        try {
          const data = await login(values);
          localStorage.setItem('token', data.token);
          nav('/main')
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
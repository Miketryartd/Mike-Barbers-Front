import { Link } from 'react-router'
import AuthLayout from '../components/AuthLayout'
import FormField from '../components/FormField'
import useLogin from '../hooks/useLogin'

export default function Login() {
  const { values, errors, serverError, loading, handleChange, handleSubmit } =
    useLogin()

  return (
    <AuthLayout eyebrow="Member Login" title="Welcome Back">
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <FormField
          type="email"
          name="email"
          placeholder="Email"
          value={values.email}
          onChange={handleChange}
          error={errors.email?.[0]}
          autoComplete="email"
          required
        />

        <FormField
          type="password"
          name="password"
          placeholder="Password"
          value={values.password}
          onChange={handleChange}
          error={errors.password?.[0]}
          autoComplete="current-password"
          minLength={8}
          required
        />

        {serverError && <p className="text-red-400">{serverError}</p>}

        <button
          type="submit"
          disabled={loading}
          className="mt-1 cursor-pointer bg-gold px-4 py-3 text-sm font-semibold uppercase tracking-widest text-black transition-colors hover:bg-white disabled:opacity-50"
        >
          {loading ? 'Logging in...' : 'Login'}
        </button>
      </form>

      <p className="text-center text-sm text-white/60">
        New here?{' '}
        <Link to="/register" className="text-gold hover:underline">
          Register
        </Link>
      </p>
    </AuthLayout>
  )
}
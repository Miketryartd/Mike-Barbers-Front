import { Link } from 'react-router'
import AuthLayout from '../components/AuthLayout'
import FormField from '../components/FormField'
import { useRegister } from '../hooks/useRegister'

export default function Register() {
  const { values, errors, serverError, loading, handleChange, handleSubmit } =
    useRegister()

  return (
    <AuthLayout eyebrow="Join the Shop" title="Create Account">
      <form onSubmit={handleSubmit} className="flex flex-col gap-5">
        <FormField
          name="name"
          placeholder="Full Name"
          value={values.name}
          onChange={handleChange}
          error={errors.name?.[0]}
          autoComplete="name"
          required
        />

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
          autoComplete="new-password"
          minLength={8}
          required
        />

        {serverError && <p className="text-red-400">{serverError}</p>}

        <button
          type="submit"
          disabled={loading}
          className="mt-1 cursor-pointer bg-gold px-4 py-3 text-sm font-semibold uppercase tracking-widest text-black transition-colors hover:bg-white disabled:opacity-50"
        >
          {loading ? 'Registering...' : 'Register'}
        </button>
      </form>

      <p className="text-center text-sm text-white/60">
        Already a member?{' '}
        <Link to="/login" className="text-gold hover:underline">
          Login
        </Link>
      </p>
    </AuthLayout>
  )
}
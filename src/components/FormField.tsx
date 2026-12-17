import type { ComponentProps } from 'react'

interface FormFieldProps extends ComponentProps<'input'> {
  error?: string
}

export default function FormField({ error, ...inputProps }: FormFieldProps) {
  return (
    <div className="flex flex-col gap-1">
      <input
        {...inputProps}
        className="border border-white/15 bg-white/5 px-4 py-3 text-white transition-colors placeholder:text-white/40 focus:border-gold focus:bg-white/[0.07] focus:outline-none"
      />
      {error && <p className="text-sm text-red-400">{error}</p>}
    </div>
  )
}
import { useId } from 'react'
import clsx from 'clsx'

export default function Input({ label, error, className, ...props }) {
  const id = useId()
  const erroId = `${id}-erro`

  return (
    <div className={className}>
      <label htmlFor={id} className="block text-sm font-semibold">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? erroId : undefined}
        className={clsx(
          'mt-1 w-full rounded-lg border-2 bg-white px-3 py-2 outline-none focus-visible:ring-4',
          error
            ? 'border-red-600 focus-visible:ring-red-600/20'
            : 'border-slate-300 focus:border-ink focus-visible:ring-ink/15',
        )}
        {...props}
      />
      {error && (
        <p id={erroId} className="mt-1 text-sm font-medium text-red-600">
          {error}
        </p>
      )}
    </div>
  )
}

import clsx from 'clsx'

// Cada variante tem as classes completas escritas por extenso.
// (O Tailwind não enxerga classes montadas com template literal tipo `bg-${cor}-500`)
const variantes = {
  primary: 'bg-ink text-white hover:bg-ink/85 focus-visible:ring-ink/30',
  secondary: 'bg-slate-200 text-ink hover:bg-slate-300 focus-visible:ring-slate-400/40',
  danger: 'bg-red-600 text-white hover:bg-red-700 focus-visible:ring-red-600/30',
}

export default function Button({ variant = 'primary', className, children, ...props }) {
  return (
    <button
      type="button"
      className={clsx(
        'rounded-lg px-4 py-2 font-semibold transition focus:outline-none focus-visible:ring-4 disabled:cursor-not-allowed disabled:opacity-50',
        variantes[variant],
        className,
      )}
      {...props}
    >
      {children}
    </button>
  )
}

import clsx from 'clsx'

const variantes = {
  primary: 'bg-ink text-white',
  success: 'bg-green-100 text-green-800',
  danger: 'bg-red-100 text-red-800',
  warning: 'bg-amber-100 text-amber-800',
}

export default function Badge({ variant = 'primary', className, children }) {
  return (
    <span className={clsx('inline-block rounded-full px-3 py-1 text-xs font-semibold', variantes[variant], className)}>
      {children}
    </span>
  )
}

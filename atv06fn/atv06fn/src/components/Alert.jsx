import clsx from 'clsx'

// Parte 3: as cores de fundo, borda e texto mudam de acordo com a prop variant.
const variantes = {
  success: { classes: 'bg-green-50 border-green-600 text-green-900', icone: '✓', role: 'status' },
  error: { classes: 'bg-red-50 border-red-600 text-red-900', icone: '✕', role: 'alert' },
  warning: { classes: 'bg-amber-50 border-amber-500 text-amber-900', icone: '!', role: 'alert' },
}

export default function Alert({ variant = 'success', className, children }) {
  const { classes, icone, role } = variantes[variant] ?? variantes.success

  return (
    <div role={role} className={clsx('flex gap-3 rounded-lg border-l-4 p-4', classes, className)}>
      <span aria-hidden="true" className="font-bold">
        {icone}
      </span>
      <div>{children}</div>
    </div>
  )
}

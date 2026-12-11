import clsx from 'clsx'

// Refatoração do Card da semana anterior: o CSS tradicional virou classes do Tailwind.
export default function Card({ titulo, className, children, rodape }) {
  return (
    <article className={clsx('overflow-hidden rounded-2xl bg-white shadow-md', className)}>
      <div className="p-5">
        {titulo && <h3 className="mb-2 font-display text-xl font-bold">{titulo}</h3>}
        <div className="text-slate-700">{children}</div>
      </div>
      {rodape && <div className="border-t border-slate-200 bg-slate-50 px-5 py-3">{rodape}</div>}
    </article>
  )
}

import clsx from 'clsx'

export default function Input({ className, label, error, ...props }) {
  return (
    <label className="block">
      {label ? <span className="mb-1 block text-sm text-slate-300">{label}</span> : null}
      <input
        className={clsx(
          'h-10 w-full rounded-lg border bg-slate-950 px-3 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2',
          error
            ? 'border-rose-500/70 focus:ring-rose-400/30'
            : 'border-slate-700 focus:ring-emerald-400/30',
          className
        )}
        {...props}
      />
      {error ? <p className="mt-1 text-xs text-rose-300">{error}</p> : null}
    </label>
  )
}


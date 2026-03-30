import clsx from 'clsx'

export default function Button({
  className,
  variant = 'primary',
  size = 'md',
  type = 'button',
  ...props
}) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition focus:outline-none focus:ring-2 focus:ring-emerald-400/40 disabled:opacity-50 disabled:cursor-not-allowed'

  const variants = {
    primary:
      'bg-emerald-500 text-slate-950 hover:bg-emerald-400 active:bg-emerald-600',
    secondary:
      'bg-slate-800 text-slate-100 hover:bg-slate-700 active:bg-slate-900 border border-slate-700',
    danger:
      'bg-rose-500 text-slate-950 hover:bg-rose-400 active:bg-rose-600',
    ghost: 'bg-transparent text-slate-200 hover:bg-slate-800',
  }

  const sizes = {
    sm: 'h-9 px-3 text-sm',
    md: 'h-10 px-4 text-sm',
    lg: 'h-11 px-5 text-base',
  }

  return (
    <button
      type={type}
      className={clsx(base, variants[variant], sizes[size], className)}
      {...props}
    />
  )
}


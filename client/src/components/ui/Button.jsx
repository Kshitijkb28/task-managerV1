import { cn } from '@/lib/utils'
import { Spinner } from './Spinner'

const variants = {
  primary: 'bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/30 hover:bg-neon-cyan/20 hover:border-neon-cyan/50 hover:shadow-[0_0_20px_rgba(0,245,255,0.2)] focus:ring-neon-cyan/50',
  secondary: 'bg-dark-600/50 text-dark-100 border border-dark-400/50 hover:bg-dark-500/50 hover:border-dark-300/50 focus:ring-dark-400',
  danger: 'bg-red-500/10 text-red-400 border border-red-500/30 hover:bg-red-500/20 hover:border-red-500/50 focus:ring-red-500/50',
  ghost: 'bg-transparent text-dark-200 hover:bg-dark-600/30 hover:text-dark-100 border border-transparent focus:ring-dark-400',
}

const sizes = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-sm',
  lg: 'px-6 py-3 text-base',
}

export function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  className = '',
  ...props
}) {
  return (
    <button
      className={cn(
        'inline-flex items-center justify-center gap-2 font-medium rounded-lg transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-dark-900 disabled:opacity-40 disabled:cursor-not-allowed',
        variants[variant],
        sizes[size],
        className
      )}
      disabled={disabled || loading}
      {...props}
    >
      {loading && <Spinner className="h-4 w-4" />}
      {children}
    </button>
  )
}

import { forwardRef } from 'react'
import { cn } from '@/lib/utils'

export const Input = forwardRef(function Input(
  { label, error, icon: Icon, className = '', ...props },
  ref
) {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-dark-100 mb-1.5">
          {label}
        </label>
      )}
      <div className="relative">
        {Icon && (
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Icon className="h-4 w-4 text-dark-300" />
          </div>
        )}
        <input
          ref={ref}
          className={cn(
            'block w-full rounded-lg bg-dark-700/50 border border-dark-400/50 px-3 py-2.5 text-sm text-white placeholder:text-dark-300 focus:outline-none focus:ring-2 focus:ring-neon-cyan/40 focus:border-neon-cyan/50 transition-all duration-200',
            Icon && 'pl-10',
            error && 'border-red-500/50 focus:ring-red-500/40',
            className
          )}
          {...props}
        />
      </div>
      {error && <p className="mt-1 text-sm text-red-400">{error}</p>}
    </div>
  )
})

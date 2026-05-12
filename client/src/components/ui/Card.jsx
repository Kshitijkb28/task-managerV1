import { cn } from '@/lib/utils'

export function Card({ className = '', children, ...props }) {
  return (
    <div className={cn('glass rounded-xl', className)} {...props}>
      {children}
    </div>
  )
}

export function CardHeader({ className = '', children }) {
  return <div className={cn('px-6 py-4 border-b border-white/5', className)}>{children}</div>
}

export function CardTitle({ className = '', children }) {
  return <h3 className={cn('text-lg font-semibold text-white', className)}>{children}</h3>
}

export function CardContent({ className = '', children }) {
  return <div className={cn('px-6 py-4', className)}>{children}</div>
}

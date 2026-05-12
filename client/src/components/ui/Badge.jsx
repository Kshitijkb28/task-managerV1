import { cn } from '@/lib/utils'

const statusVariants = {
  todo: 'bg-dark-500/50 text-dark-100 border-dark-400/50',
  in_progress: 'bg-neon-cyan/10 text-neon-cyan border-neon-cyan/30',
  in_review: 'bg-neon-purple/10 text-neon-purple border-neon-purple/30',
  done: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30',
}

const priorityVariants = {
  low: 'bg-dark-500/50 text-dark-200 border-dark-400/50',
  medium: 'bg-amber-500/10 text-amber-400 border-amber-500/30',
  high: 'bg-orange-500/10 text-orange-400 border-orange-500/30',
  urgent: 'bg-red-500/10 text-red-400 border-red-500/30',
}

const roleVariants = {
  admin: 'bg-neon-purple/10 text-neon-purple border-neon-purple/30',
  member: 'bg-dark-500/50 text-dark-200 border-dark-400/50',
  owner: 'bg-neon-cyan/10 text-neon-cyan border-neon-cyan/30',
}

const labels = {
  todo: 'To Do',
  in_progress: 'In Progress',
  in_review: 'In Review',
  done: 'Done',
  low: 'Low',
  medium: 'Medium',
  high: 'High',
  urgent: 'Urgent',
  admin: 'Admin',
  member: 'Member',
  owner: 'Owner',
}

export function Badge({ variant = 'todo', type = 'status', className = '' }) {
  const map = type === 'priority' ? priorityVariants : type === 'role' ? roleVariants : statusVariants
  return (
    <span
      className={cn(
        'inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border',
        map[variant] || 'bg-dark-500/50 text-dark-200 border-dark-400/50',
        className
      )}
    >
      {labels[variant] || variant}
    </span>
  )
}

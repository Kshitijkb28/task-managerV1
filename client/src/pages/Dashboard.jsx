import { useState, useEffect } from 'react'
import { CheckSquare, Clock, AlertTriangle, ListTodo } from 'lucide-react'
import { api } from '@/lib/api'
import { Card, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Spinner } from '@/components/ui/Spinner'

export default function Dashboard() {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    api.get('/dashboard')
      .then((res) => setStats(res))
      .catch((err) => setError(err.message))
      .finally(() => setLoading(false))
  }, [])

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Spinner className="h-8 w-8" />
      </div>
    )
  }

  if (error) {
    return (
      <div className="p-4 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400">{error}</div>
    )
  }

  const statCards = [
    { label: 'Total Tasks', value: stats?.totalTasks || 0, icon: ListTodo, color: 'text-neon-cyan', glow: 'shadow-[0_0_15px_rgba(0,245,255,0.1)]', border: 'border-neon-cyan/20' },
    { label: 'In Progress', value: stats?.statusCounts?.in_progress || 0, icon: Clock, color: 'text-amber-400', glow: 'shadow-[0_0_15px_rgba(245,158,11,0.1)]', border: 'border-amber-500/20' },
    { label: 'Completed', value: stats?.statusCounts?.done || 0, icon: CheckSquare, color: 'text-emerald-400', glow: 'shadow-[0_0_15px_rgba(16,185,129,0.1)]', border: 'border-emerald-500/20' },
    { label: 'Overdue', value: stats?.overdue || 0, icon: AlertTriangle, color: 'text-red-400', glow: 'shadow-[0_0_15px_rgba(239,68,68,0.1)]', border: 'border-red-500/20' },
  ]

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">Dashboard</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {statCards.map(({ label, value, icon: Icon, color, glow, border }) => (
          <Card key={label} className={`${glow} ${border}`}>
            <CardContent className="flex items-center gap-4">
              <div className={`p-3 rounded-lg bg-dark-700/50 ${border}`}>
                <Icon className={`h-6 w-6 ${color}`} />
              </div>
              <div>
                <p className="text-sm text-dark-200">{label}</p>
                <p className="text-2xl font-bold text-white">{value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <div className="px-6 py-4 border-b border-white/5">
          <h2 className="text-lg font-semibold text-white">Overdue Tasks</h2>
        </div>
        <div className="divide-y divide-white/5">
          {stats?.recentOverdue?.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <CheckSquare className="h-10 w-10 text-dark-400 mx-auto mb-3" />
              <p className="text-dark-200">No overdue tasks. You&apos;re on track!</p>
            </div>
          ) : (
            stats?.recentOverdue?.map((task) => (
              <div key={task._id} className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-medium text-white">{task.title}</p>
                  <p className="text-xs text-dark-300 mt-0.5">
                    Due: {new Date(task.dueDate).toLocaleDateString()}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <Badge variant={task.priority} type="priority" />
                  <Badge variant={task.status} type="status" />
                </div>
              </div>
            ))
          )}
        </div>
      </Card>
    </div>
  )
}

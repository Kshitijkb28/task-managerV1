import { useState, useEffect } from 'react'
import { api } from '@/lib/api'
import { Card } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Spinner } from '@/components/ui/Spinner'
import { Modal } from '@/components/ui/Modal'
import { Button } from '@/components/ui/Button'
import { CheckSquare } from 'lucide-react'

export default function Tasks() {
  const [tasks, setTasks] = useState([])
  const [projects, setProjects] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filters, setFilters] = useState({ status: '', priority: '', project: '' })
  const [editTask, setEditTask] = useState(null)
  const [saving, setSaving] = useState(false)

  const selectClasses = 'rounded-lg bg-dark-700/50 border border-dark-400/50 px-3 py-2 text-sm text-white focus:outline-none focus:ring-2 focus:ring-neon-cyan/40 focus:border-neon-cyan/50 transition-all duration-200'

  const fetchTasks = async () => {
    try {
      const params = new URLSearchParams()
      if (filters.status) params.set('status', filters.status)
      if (filters.priority) params.set('priority', filters.priority)
      if (filters.project) params.set('project', filters.project)
      const query = params.toString() ? `?${params}` : ''
      const [taskRes, projRes] = await Promise.all([
        api.get(`/tasks${query}`),
        api.get('/projects'),
      ])
      setTasks(taskRes.tasks)
      setProjects(projRes.projects)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => { fetchTasks() }, [filters])

  const handleStatusChange = async (task, newStatus) => {
    try {
      await api.put(`/projects/${task.project?._id || task.project}/tasks/${task._id}`, { status: newStatus })
      fetchTasks()
    } catch (err) {
      setError(err.message)
    }
  }

  const handleUpdateTask = async (e) => {
    e.preventDefault()
    setSaving(true)
    try {
      await api.put(`/projects/${editTask.project?._id || editTask.project}/tasks/${editTask._id}`, {
        title: editTask.title,
        description: editTask.description,
        priority: editTask.priority,
        status: editTask.status,
        dueDate: editTask.dueDate || undefined,
      })
      setEditTask(null)
      fetchTasks()
    } catch (err) {
      setError(err.message)
    } finally {
      setSaving(false)
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <Spinner className="h-8 w-8" />
      </div>
    )
  }

  return (
    <div>
      <h1 className="text-2xl font-bold text-white mb-6">Tasks</h1>

      {error && <div className="mb-4 p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-red-400 text-sm">{error}</div>}

      <div className="flex flex-wrap gap-3 mb-6">
        <select
          className={selectClasses}
          value={filters.status}
          onChange={(e) => setFilters({ ...filters, status: e.target.value })}
        >
          <option value="">All Statuses</option>
          <option value="todo">To Do</option>
          <option value="in_progress">In Progress</option>
          <option value="in_review">In Review</option>
          <option value="done">Done</option>
        </select>
        <select
          className={selectClasses}
          value={filters.priority}
          onChange={(e) => setFilters({ ...filters, priority: e.target.value })}
        >
          <option value="">All Priorities</option>
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
          <option value="urgent">Urgent</option>
        </select>
        <select
          className={selectClasses}
          value={filters.project}
          onChange={(e) => setFilters({ ...filters, project: e.target.value })}
        >
          <option value="">All Projects</option>
          {projects.map((p) => (
            <option key={p._id} value={p._id}>{p.name}</option>
          ))}
        </select>
      </div>

      <Card>
        {tasks.length === 0 ? (
          <div className="px-6 py-12 text-center">
            <CheckSquare className="h-12 w-12 text-dark-400 mx-auto mb-3" />
            <p className="text-dark-200">No tasks found matching your filters.</p>
          </div>
        ) : (
          <>
            <div className="hidden md:block divide-y divide-white/5">
              <div className="px-6 py-3 bg-dark-700/30 grid grid-cols-12 gap-4 text-xs font-medium text-dark-200 uppercase tracking-wider">
                <div className="col-span-4">Title</div>
                <div className="col-span-2">Project</div>
                <div className="col-span-2">Status</div>
                <div className="col-span-2">Priority</div>
                <div className="col-span-2">Due Date</div>
              </div>
              {tasks.map((task) => (
                <div
                  key={task._id}
                  className="px-6 py-3 grid grid-cols-12 gap-4 items-center hover:bg-dark-700/20 cursor-pointer transition-colors"
                  onClick={() => setEditTask({ ...task })}
                >
                  <div className="col-span-4">
                    <p className="text-sm font-medium text-white">{task.title}</p>
                    <p className="text-xs text-dark-300">{task.assignee?.name || 'Unassigned'}</p>
                  </div>
                  <div className="col-span-2 text-sm text-dark-200">
                    {task.project?.name || '—'}
                  </div>
                  <div className="col-span-2">
                    <select
                      className="rounded bg-dark-700/50 border border-dark-400/50 px-2 py-1 text-xs text-white focus:outline-none focus:ring-1 focus:ring-neon-cyan/40"
                      value={task.status}
                      onClick={(e) => e.stopPropagation()}
                      onChange={(e) => handleStatusChange(task, e.target.value)}
                    >
                      <option value="todo">To Do</option>
                      <option value="in_progress">In Progress</option>
                      <option value="in_review">In Review</option>
                      <option value="done">Done</option>
                    </select>
                  </div>
                  <div className="col-span-2">
                    <Badge variant={task.priority} type="priority" />
                  </div>
                  <div className="col-span-2 text-sm text-dark-200">
                    {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : '—'}
                  </div>
                </div>
              ))}
            </div>

            <div className="md:hidden divide-y divide-white/5">
              {tasks.map((task) => (
                <div
                  key={task._id}
                  className="px-4 py-3 space-y-2 cursor-pointer hover:bg-dark-700/20 transition-colors"
                  onClick={() => setEditTask({ ...task })}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-sm font-medium text-white">{task.title}</p>
                      <p className="text-xs text-dark-300">{task.project?.name || '—'}</p>
                    </div>
                    <Badge variant={task.priority} type="priority" />
                  </div>
                  <div className="flex items-center justify-between">
                    <select
                      className="rounded bg-dark-700/50 border border-dark-400/50 px-2 py-1 text-xs text-white focus:outline-none focus:ring-1 focus:ring-neon-cyan/40"
                      value={task.status}
                      onClick={(e) => e.stopPropagation()}
                      onChange={(e) => handleStatusChange(task, e.target.value)}
                    >
                      <option value="todo">To Do</option>
                      <option value="in_progress">In Progress</option>
                      <option value="in_review">In Review</option>
                      <option value="done">Done</option>
                    </select>
                    <span className="text-xs text-dark-300">
                      {task.dueDate ? new Date(task.dueDate).toLocaleDateString() : 'No due date'}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </Card>

      <Modal open={!!editTask} onClose={() => setEditTask(null)} title="Edit Task">
        {editTask && (
          <form onSubmit={handleUpdateTask} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-dark-100 mb-1.5">Title</label>
              <input
                className="block w-full rounded-lg bg-dark-700/50 border border-dark-400/50 px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-neon-cyan/40 focus:border-neon-cyan/50 transition-all duration-200"
                value={editTask.title}
                onChange={(e) => setEditTask({ ...editTask, title: e.target.value })}
                required
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-dark-100 mb-1.5">Description</label>
              <textarea
                className="block w-full rounded-lg bg-dark-700/50 border border-dark-400/50 px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-neon-cyan/40 focus:border-neon-cyan/50 transition-all duration-200"
                rows={3}
                value={editTask.description || ''}
                onChange={(e) => setEditTask({ ...editTask, description: e.target.value })}
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-dark-100 mb-1.5">Status</label>
                <select
                  className={selectClasses + ' w-full'}
                  value={editTask.status}
                  onChange={(e) => setEditTask({ ...editTask, status: e.target.value })}
                >
                  <option value="todo">To Do</option>
                  <option value="in_progress">In Progress</option>
                  <option value="in_review">In Review</option>
                  <option value="done">Done</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-dark-100 mb-1.5">Priority</label>
                <select
                  className={selectClasses + ' w-full'}
                  value={editTask.priority}
                  onChange={(e) => setEditTask({ ...editTask, priority: e.target.value })}
                >
                  <option value="low">Low</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                  <option value="urgent">Urgent</option>
                </select>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-dark-100 mb-1.5">Due Date</label>
              <input
                type="date"
                className="block w-full rounded-lg bg-dark-700/50 border border-dark-400/50 px-3 py-2.5 text-sm text-white focus:outline-none focus:ring-2 focus:ring-neon-cyan/40 focus:border-neon-cyan/50 transition-all duration-200"
                value={editTask.dueDate ? editTask.dueDate.split('T')[0] : ''}
                onChange={(e) => setEditTask({ ...editTask, dueDate: e.target.value })}
              />
            </div>
            <div className="flex justify-end gap-3">
              <Button type="button" variant="secondary" onClick={() => setEditTask(null)}>Cancel</Button>
              <Button type="submit" loading={saving}>Save Changes</Button>
            </div>
          </form>
        )}
      </Modal>
    </div>
  )
}

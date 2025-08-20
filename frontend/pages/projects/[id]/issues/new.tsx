import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import api from '@/lib/api'
import { User } from '@/types'

export default function NewIssue() {
  const router = useRouter()
  const { id } = router.query
  const [users, setUsers] = useState<User[]>([])
  const [issue, setIssue] = useState({
    title: '',
    description: '',
    issue_type: 'task' as 'bug' | 'task' | 'story',
    priority: 'med' as 'low' | 'med' | 'high',
    assignee_id: '',
  })
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      // Get project members first
      const projectResponse = await api.get(`/projects/${id}/`)
      let allUsers = projectResponse.data.members || []
      
      // Also get all users from the user search endpoint
      try {
        const usersResponse = await api.get('/auth/search/?q=')
        const searchedUsers = usersResponse.data || []
        
        // Combine and deduplicate users
        const userMap = new Map()
        allUsers.forEach(user => userMap.set(user.id, user))
        searchedUsers.forEach(user => userMap.set(user.id, user))
        
        setUsers(Array.from(userMap.values()))
      } catch (searchError) {
        // If search fails, just use project members
        console.warn('Could not fetch all users, using project members:', searchError)
        setUsers(allUsers)
      }
    } catch (error) {
      console.error('Error fetching users:', error)
      setUsers([])
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)

    try {
      const payload = {
        ...issue,
        project: Number(id),
        assignee_id: issue.assignee_id ? Number(issue.assignee_id) : null,
      }
      
      await api.post('/issues/', payload)
      router.push(`/projects/${id}/board`)
    } catch (error) {
      console.error('Error creating issue:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="space-y-8">
        {/* Header */}
        <div className="border-b border-gray-200 dark:border-gray-700 pb-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Create Issue</h1>
              <p className="mt-2 text-gray-600 dark:text-gray-400">
                Add a new issue to track work, bugs, or feature requests.
              </p>
            </div>
            <button
              type="button"
              onClick={() => router.back()}
              className="inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>

        {/* Main Form */}
        <div className="bg-white dark:bg-gray-800 shadow-sm rounded-xl border border-gray-200 dark:border-gray-700">
          <form onSubmit={handleSubmit} className="p-8 space-y-8">
            {/* Issue Title */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <label htmlFor="title" className="block text-sm font-medium text-gray-900 dark:text-gray-200 mb-2">
                  Issue Title *
                </label>
                <input
                  type="text"
                  name="title"
                  id="title"
                  required
                  className="block w-full px-4 py-3 text-lg border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm placeholder-gray-400 dark:placeholder-gray-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                  placeholder="e.g., Fix login button alignment on mobile"
                  value={issue.title}
                  onChange={(e) => setIssue({ ...issue, title: e.target.value })}
                />
              </div>

              {/* Issue Type */}
              <div>
                <label htmlFor="issue_type" className="block text-sm font-medium text-gray-900 dark:text-gray-200 mb-2">
                  Issue Type
                </label>
                <div className="space-y-2">
                  {[
                    { value: 'task', label: 'Task', icon: '📋', color: 'bg-blue-50 border-blue-200 text-blue-800 dark:bg-blue-900/20 dark:border-blue-800 dark:text-blue-200' },
                    { value: 'bug', label: 'Bug', icon: '🐛', color: 'bg-red-50 border-red-200 text-red-800 dark:bg-red-900/20 dark:border-red-800 dark:text-red-200' },
                    { value: 'story', label: 'Story', icon: '📖', color: 'bg-green-50 border-green-200 text-green-800 dark:bg-green-900/20 dark:border-green-800 dark:text-green-200' }
                  ].map((type) => (
                    <label key={type.value} className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        name="issue_type"
                        value={type.value}
                        checked={issue.issue_type === type.value}
                        onChange={(e) => setIssue({ ...issue, issue_type: e.target.value as any })}
                        className="sr-only"
                      />
                      <div className={`flex items-center px-3 py-2 rounded-lg border-2 transition-all ${
                        issue.issue_type === type.value ? type.color : 'bg-gray-50 border-gray-200 text-gray-600 dark:bg-gray-700 dark:border-gray-600 dark:text-gray-400'
                      } hover:bg-opacity-50`}>
                        <span className="text-lg mr-2">{type.icon}</span>
                        <span className="text-sm font-medium">{type.label}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            </div>

            {/* Description */}
            <div>
              <label htmlFor="description" className="block text-sm font-medium text-gray-900 dark:text-gray-200 mb-2">
                Description
              </label>
              <textarea
                id="description"
                name="description"
                rows={6}
                className="block w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm placeholder-gray-400 dark:placeholder-gray-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 resize-none transition-colors"
                placeholder="Describe the issue in detail. Include steps to reproduce for bugs, acceptance criteria for stories, or implementation details for tasks..."
                value={issue.description}
                onChange={(e) => setIssue({ ...issue, description: e.target.value })}
              />
            </div>

            {/* Priority and Assignee */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Priority */}
              <div>
                <label className="block text-sm font-medium text-gray-900 dark:text-gray-200 mb-3">
                  Priority
                </label>
                <div className="space-y-2">
                  {[
                    { value: 'low', label: 'Low', icon: '🟢', description: 'Nice to have' },
                    { value: 'med', label: 'Medium', icon: '🟡', description: 'Should be done' },
                    { value: 'high', label: 'High', icon: '🔴', description: 'Must be done' }
                  ].map((priority) => (
                    <label key={priority.value} className="flex items-center cursor-pointer">
                      <input
                        type="radio"
                        name="priority"
                        value={priority.value}
                        checked={issue.priority === priority.value}
                        onChange={(e) => setIssue({ ...issue, priority: e.target.value as any })}
                        className="sr-only"
                      />
                      <div className={`flex items-center justify-between w-full px-3 py-2 rounded-lg border-2 transition-all ${
                        issue.priority === priority.value 
                          ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20' 
                          : 'border-gray-200 dark:border-gray-600 hover:border-gray-300 dark:hover:border-gray-500'
                      }`}>
                        <div className="flex items-center">
                          <span className="text-lg mr-3">{priority.icon}</span>
                          <div>
                            <span className="text-sm font-medium text-gray-900 dark:text-white">{priority.label}</span>
                            <p className="text-xs text-gray-500 dark:text-gray-400">{priority.description}</p>
                          </div>
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Assignee */}
              <div>
                <label htmlFor="assignee_id" className="block text-sm font-medium text-gray-900 dark:text-gray-200 mb-2">
                  Assignee
                </label>
                <select
                  id="assignee_id"
                  name="assignee_id"
                  className="block w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                  value={issue.assignee_id}
                  onChange={(e) => setIssue({ ...issue, assignee_id: e.target.value })}
                >
                  <option value="">👤 Unassigned</option>
                  {users.map((user) => (
                    <option key={user.id} value={user.id}>
                      👨‍💻 {user.first_name} {user.last_name} (@{user.username})
                    </option>
                  ))}
                </select>
                <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
                  Who should work on this issue?
                </p>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="flex justify-between items-center pt-6 border-t border-gray-200 dark:border-gray-700">
              <div className="text-sm text-gray-500 dark:text-gray-400">
                * Required fields
              </div>
              <div className="flex space-x-3">
                <button
                  type="submit"
                  disabled={loading || !issue.title.trim()}
                  className="inline-flex items-center px-6 py-3 border border-transparent shadow-lg text-sm font-medium rounded-lg text-white bg-gradient-to-r from-primary-500 to-primary-600 hover:from-primary-600 hover:to-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
                >
                  {loading ? (
                    <>
                      <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                      Creating Issue...
                    </>
                  ) : (
                    <>
                      <svg className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                      </svg>
                      Create Issue
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

import { useState, useEffect } from 'react'
import { useRouter } from 'next/router'
import Link from 'next/link'
import api from '@/lib/api'
import { Issue, Comment, User } from '@/types'
import { 
  ArrowLeftIcon, 
  PencilIcon, 
  ChatBubbleLeftIcon,
  PaperClipIcon,
  CalendarIcon,
  UserIcon
} from '@heroicons/react/24/outline'
import { 
  BugAntIcon, 
  RectangleStackIcon, 
  BookOpenIcon,
  ExclamationTriangleIcon,
  ExclamationCircleIcon,
  MinusCircleIcon
} from '@heroicons/react/24/solid'

export default function IssueDetail() {
  const router = useRouter()
  const { id } = router.query
  const [issue, setIssue] = useState<Issue | null>(null)
  const [comments, setComments] = useState<Comment[]>([])
  const [loading, setLoading] = useState(true)
  const [newComment, setNewComment] = useState('')
  const [submittingComment, setSubmittingComment] = useState(false)

  useEffect(() => {
    if (id) {
      fetchIssueDetails()
    }
  }, [id])

  const fetchIssueDetails = async () => {
    try {
      const [issueResponse, commentsResponse] = await Promise.all([
        api.get(`/issues/${id}/`),
        api.get(`/comments/?issue=${id}`)
      ])
      
      setIssue(issueResponse.data)
      setComments(commentsResponse.data.results || commentsResponse.data)
    } catch (error) {
      console.error('Error fetching issue details:', error)
      if (error.response?.status === 404) {
        router.push('/404')
      }
    } finally {
      setLoading(false)
    }
  }

  const handleCommentSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!newComment.trim()) return

    setSubmittingComment(true)
    try {
      const response = await api.post('/comments/', {
        issue: Number(id),
        text: newComment.trim()
      })
      
      setComments([...comments, response.data])
      setNewComment('')
    } catch (error) {
      console.error('Error posting comment:', error)
    } finally {
      setSubmittingComment(false)
    }
  }

  const getIssueTypeIcon = (type: string) => {
    switch (type) {
      case 'bug':
        return <BugAntIcon className="h-5 w-5 text-red-500" />
      case 'task':
        return <RectangleStackIcon className="h-5 w-5 text-blue-500" />
      case 'story':
        return <BookOpenIcon className="h-5 w-5 text-green-500" />
      default:
        return <RectangleStackIcon className="h-5 w-5 text-gray-500" />
    }
  }

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'high':
        return <ExclamationTriangleIcon className="h-4 w-4 text-red-500" />
      case 'med':
        return <ExclamationCircleIcon className="h-4 w-4 text-yellow-500" />
      case 'low':
        return <MinusCircleIcon className="h-4 w-4 text-green-500" />
      default:
        return <MinusCircleIcon className="h-4 w-4 text-gray-500" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'todo':
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
      case 'inprogress':
        return 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-200'
      case 'done':
        return 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
    }
  }

  const formatStatus = (status: string) => {
    switch (status) {
      case 'todo':
        return 'To Do'
      case 'inprogress':
        return 'In Progress'
      case 'done':
        return 'Done'
      default:
        return status
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    )
  }

  if (!issue) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Issue not found</h2>
          <Link href="/" className="text-primary-600 hover:text-primary-500">
            ← Back to projects
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <Link 
            href={`/projects/${issue.project}/board`}
            className="inline-flex items-center text-primary-600 dark:text-primary-400 hover:text-primary-800 dark:hover:text-primary-200 mb-4 transition-colors"
          >
            <ArrowLeftIcon className="h-4 w-4 mr-2" />
            Back to Board
          </Link>
          
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-3">
              {getIssueTypeIcon(issue.issue_type)}
              <div>
                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{issue.title}</h1>
                <p className="text-gray-600 dark:text-gray-400">#{issue.id}</p>
              </div>
            </div>
            <Link
              href={`/issues/${issue.id}/edit`}
              className="inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
            >
              <PencilIcon className="h-4 w-4 mr-2" />
              Edit
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Description */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Description</h3>
              {issue.description ? (
                <div className="prose dark:prose-invert max-w-none">
                  <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">{issue.description}</p>
                </div>
              ) : (
                <p className="text-gray-500 dark:text-gray-400 italic">No description provided</p>
              )}
            </div>

            {/* Attachments */}
            {issue.attachments && issue.attachments.length > 0 && (
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                  <PaperClipIcon className="h-5 w-5 mr-2" />
                  Attachments
                </h3>
                <div className="space-y-2">
                  {issue.attachments.map((attachment) => (
                    <div key={attachment.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                      <span className="text-sm text-gray-700 dark:text-gray-300">{attachment.file}</span>
                      <a 
                        href={attachment.file} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-primary-600 hover:text-primary-800 text-sm font-medium"
                      >
                        Download
                      </a>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Comments */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-6 flex items-center">
                <ChatBubbleLeftIcon className="h-5 w-5 mr-2" />
                Comments ({comments.length})
              </h3>

              {/* Comment Form */}
              <form onSubmit={handleCommentSubmit} className="mb-6">
                <div className="mb-4">
                  <textarea
                    rows={3}
                    className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:ring-primary-500 focus:border-primary-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500 resize-none"
                    placeholder="Add a comment..."
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                  />
                </div>
                <button
                  type="submit"
                  disabled={!newComment.trim() || submittingComment}
                  className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                >
                  {submittingComment ? 'Posting...' : 'Comment'}
                </button>
              </form>

              {/* Comments List */}
              <div className="space-y-4">
                {comments.length === 0 ? (
                  <p className="text-gray-500 dark:text-gray-400 text-center py-8">No comments yet. Be the first to comment!</p>
                ) : (
                  comments.map((comment) => (
                    <div key={comment.id} className="border-l-4 border-primary-200 dark:border-primary-800 pl-4 py-2">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center space-x-2">
                          <div className="h-6 w-6 rounded-full bg-primary-500 flex items-center justify-center text-white text-xs font-medium">
                            {comment.author?.first_name?.[0] || comment.author?.username?.[0] || '?'}
                          </div>
                          <span className="text-sm font-medium text-gray-900 dark:text-white">
                            {comment.author?.first_name} {comment.author?.last_name} 
                            <span className="text-gray-500 dark:text-gray-400 font-normal">
                              @{comment.author?.username}
                            </span>
                          </span>
                        </div>
                        <span className="text-xs text-gray-500 dark:text-gray-400">
                          {new Date(comment.created_at).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-gray-700 dark:text-gray-300 whitespace-pre-wrap">{comment.text}</p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Status & Priority */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Details</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Status</label>
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(issue.status)}`}>
                    {formatStatus(issue.status)}
                  </span>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Priority</label>
                  <div className="flex items-center space-x-2">
                    {getPriorityIcon(issue.priority)}
                    <span className="text-sm text-gray-900 dark:text-white capitalize">{issue.priority}</span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-1">Type</label>
                  <div className="flex items-center space-x-2">
                    {getIssueTypeIcon(issue.issue_type)}
                    <span className="text-sm text-gray-900 dark:text-white capitalize">{issue.issue_type}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* People */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">People</h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">Reporter</label>
                  <div className="flex items-center space-x-2">
                    <div className="h-6 w-6 rounded-full bg-primary-500 flex items-center justify-center text-white text-xs font-medium">
                      {issue.reporter?.first_name?.[0] || issue.reporter?.username?.[0]}
                    </div>
                    <span className="text-sm text-gray-900 dark:text-white">
                      {issue.reporter?.first_name} {issue.reporter?.last_name}
                    </span>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-500 dark:text-gray-400 mb-2">Assignee</label>
                  {issue.assignee ? (
                    <div className="flex items-center space-x-2">
                      <div className="h-6 w-6 rounded-full bg-primary-500 flex items-center justify-center text-white text-xs font-medium">
                        {issue.assignee.first_name?.[0] || issue.assignee.username[0]}
                      </div>
                      <span className="text-sm text-gray-900 dark:text-white">
                        {issue.assignee.first_name} {issue.assignee.last_name}
                      </span>
                    </div>
                  ) : (
                    <div className="flex items-center space-x-2 text-gray-500 dark:text-gray-400">
                      <UserIcon className="h-5 w-5" />
                      <span className="text-sm">Unassigned</span>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Dates */}
            <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 flex items-center">
                <CalendarIcon className="h-5 w-5 mr-2" />
                Dates
              </h3>
              <div className="space-y-3">
                <div>
                  <label className="block text-sm font-medium text-gray-500 dark:text-gray-400">Created</label>
                  <span className="text-sm text-gray-900 dark:text-white">
                    {new Date(issue.created_at).toLocaleDateString()}
                  </span>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-500 dark:text-gray-400">Updated</label>
                  <span className="text-sm text-gray-900 dark:text-white">
                    {new Date(issue.updated_at).toLocaleDateString()}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

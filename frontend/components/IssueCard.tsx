import { useSortable } from '@dnd-kit/sortable'
import { CSS } from '@dnd-kit/utilities'
import Link from 'next/link'
import { Issue } from '@/types'
import { BugAntIcon, RectangleStackIcon, BookOpenIcon } from '@heroicons/react/24/outline'

interface IssueCardProps {
  issue: Issue
  isDragging?: boolean
}

const getIssueTypeIcon = (type: string) => {
  switch (type) {
    case 'bug':
      return <BugAntIcon className="h-4 w-4 text-red-500" />
    case 'task':
      return <RectangleStackIcon className="h-4 w-4 text-blue-500" />
    case 'story':
      return <BookOpenIcon className="h-4 w-4 text-green-500" />
    default:
      return <RectangleStackIcon className="h-4 w-4 text-gray-500" />
  }
}

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case 'high':
      return 'bg-red-100 text-red-800'
    case 'med':
      return 'bg-yellow-100 text-yellow-800'
    case 'low':
      return 'bg-green-100 text-green-800'
    default:
      return 'bg-gray-100 text-gray-800'
  }
}

export default function IssueCard({ issue, isDragging = false }: IssueCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id: issue.id.toString() })

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.8 : 1,
  }

  return (
    <div
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      className={`bg-white dark:bg-gray-700 rounded-lg shadow border border-gray-200 dark:border-gray-600 p-4 cursor-grab hover:shadow-md dark:hover:shadow-lg transition-shadow ${
        isDragging ? 'shadow-lg dark:shadow-2xl' : ''
      }`}
    >
      <Link href={`/issues/${issue.id}`} onClick={(e) => e.stopPropagation()}>
        <div className="space-y-3">
          <div className="flex items-start justify-between">
            <div className="flex items-center space-x-2">
              {getIssueTypeIcon(issue.issue_type)}
              <span className="text-xs text-gray-500 uppercase tracking-wide">
                {issue.issue_type}
              </span>
            </div>
            <span
              className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(
                issue.priority
              )}`}
            >
              {issue.priority}
            </span>
          </div>

          <div>
            <h4 className="text-sm font-medium text-gray-900 dark:text-white line-clamp-2">
              {issue.title}
            </h4>
            {issue.description && (
              <p className="mt-1 text-xs text-gray-500 dark:text-gray-400 line-clamp-2">
                {issue.description}
              </p>
            )}
          </div>

          <div className="flex items-center justify-between">
            <div className="text-xs text-gray-500 dark:text-gray-400">
              #{issue.id}
            </div>
            {issue.assignee && (
              <div className="flex items-center space-x-1">
                <div className="h-6 w-6 rounded-full bg-primary-500 flex items-center justify-center text-white text-xs font-medium">
                  {issue.assignee.first_name?.[0] || issue.assignee.username[0]}
                </div>
              </div>
            )}
          </div>
        </div>
      </Link>
    </div>
  )
}

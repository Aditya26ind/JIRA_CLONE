import { useDroppable } from '@dnd-kit/core'
import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable'
import { Issue } from '@/types'
import IssueCard from './IssueCard'

interface BoardColumnProps {
  id: string
  title: string
  issues: Issue[]
}

export default function BoardColumn({ id, title, issues }: BoardColumnProps) {
  const { setNodeRef } = useDroppable({
    id,
  })

  return (
    <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 h-fit min-h-[500px] border border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-medium text-gray-900 dark:text-white">{title}</h3>
        <span className="bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 text-xs px-2 py-1 rounded-full">
          {issues.length}
        </span>
      </div>
      
      <div ref={setNodeRef} className="space-y-3 min-h-[400px]">
        <SortableContext items={issues.map(issue => issue.id.toString())} strategy={verticalListSortingStrategy}>
          {issues.map((issue) => (
            <IssueCard key={issue.id} issue={issue} />
          ))}
        </SortableContext>
      </div>
    </div>
  )
}

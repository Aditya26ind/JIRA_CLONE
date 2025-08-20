import { useEffect, useState } from 'react'
import { useRouter } from 'next/router'
import {
  DndContext,
  DragEndEvent,
  DragOverEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from '@dnd-kit/core'
import {
  arrayMove,
  SortableContext,
  verticalListSortingStrategy,
} from '@dnd-kit/sortable'
import api from '@/lib/api'
import { Issue, Project } from '@/types'
import BoardColumn from '@/components/BoardColumn'
import IssueCard from '@/components/IssueCard'
import { PlusIcon, UserPlusIcon } from '@heroicons/react/24/outline'
import InviteUserModal from '@/components/InviteUserModal'

const COLUMNS = [
  { id: 'todo', title: 'To Do' },
  { id: 'inprogress', title: 'In Progress' },
  { id: 'done', title: 'Done' },
]

export default function Board() {
  const router = useRouter()
  const { id } = router.query
  const [project, setProject] = useState<Project | null>(null)
  const [issues, setIssues] = useState<Issue[]>([])
  const [loading, setLoading] = useState(true)
  const [activeId, setActiveId] = useState<string | null>(null)
  const [showInviteModal, setShowInviteModal] = useState(false)

  const sensors = useSensors(
    useSensor(PointerSensor, {
      activationConstraint: {
        distance: 8,
      },
    })
  )

  useEffect(() => {
    if (id) {
      fetchProjectAndIssues()
    }
  }, [id])

  const fetchProjectAndIssues = async () => {
    try {
      const [projectResponse, issuesResponse] = await Promise.all([
        api.get(`/projects/${id}/`),
        api.get(`/issues/?project=${id}`),
      ])
      
      setProject(projectResponse.data)
      setIssues(issuesResponse.data.results || issuesResponse.data)
    } catch (error) {
      console.error('Error fetching data:', error)
    } finally {
      setLoading(false)
    }
  }

  const getIssuesByStatus = (status: string) => {
    return issues.filter((issue) => issue.status === status)
  }

  const findContainer = (id: string) => {
    if (COLUMNS.find((col) => col.id === id)) {
      return id
    }

    return COLUMNS.find((col) =>
      getIssuesByStatus(col.id).find((issue) => issue.id.toString() === id)
    )?.id
  }

  const handleDragStart = (event: DragStartEvent) => {
    setActiveId(event.active.id as string)
  }

  const handleDragOver = (event: DragOverEvent) => {
    const { active, over } = event
    const id = active.id as string
    const overId = over?.id as string

    if (!overId) return

    const activeContainer = findContainer(id)
    const overContainer = findContainer(overId)

    if (!activeContainer || !overContainer || activeContainer === overContainer) {
      return
    }

    setIssues((issues) => {
      const activeItems = getIssuesByStatus(activeContainer)
      const overItems = getIssuesByStatus(overContainer)

      const activeIndex = activeItems.findIndex((item) => item.id.toString() === id)
      const overIndex = overItems.findIndex((item) => item.id.toString() === overId)

      let newIndex: number
      if (overId in COLUMNS.map(col => col.id)) {
        newIndex = overItems.length + 1
      } else {
        const isBelowOverItem = over && overIndex < overItems.length - 1
        const modifier = isBelowOverItem ? 1 : 0
        newIndex = overIndex >= 0 ? overIndex + modifier : overItems.length + 1
      }

      return issues.map((issue) => {
        if (issue.id.toString() === id) {
          return { ...issue, status: overContainer as any }
        }
        return issue
      })
    })
  }

  const handleDragEnd = async (event: DragEndEvent) => {
    const { active, over } = event
    const id = active.id as string
    const overId = over?.id as string

    if (!overId) {
      setActiveId(null)
      return
    }

    const activeContainer = findContainer(id)
    const overContainer = findContainer(overId)

    if (!activeContainer || !overContainer) {
      setActiveId(null)
      return
    }

    const activeIndex = getIssuesByStatus(activeContainer).findIndex(
      (item) => item.id.toString() === id
    )
    const overIndex = getIssuesByStatus(overContainer).findIndex(
      (item) => item.id.toString() === overId
    )

    if (activeIndex !== overIndex || activeContainer !== overContainer) {
      const issueToUpdate = issues.find((issue) => issue.id.toString() === id)
      if (issueToUpdate) {
        try {
          await api.patch(`/issues/${issueToUpdate.id}/`, {
            status: overContainer,
          })
        } catch (error) {
          console.error('Error updating issue status:', error)
          // Revert changes on error
          fetchProjectAndIssues()
        }
      }

      setIssues((issues) => {
        if (activeContainer === overContainer) {
          const items = getIssuesByStatus(activeContainer)
          return issues.map((issue) => {
            if (items.includes(issue)) {
              const oldIndex = items.findIndex((item) => item.id.toString() === id)
              const newIndex = items.findIndex((item) => item.id.toString() === overId)
              const reorderedItems = arrayMove(items, oldIndex, newIndex)
              const currentIndex = reorderedItems.findIndex((item) => item === issue)
              return { ...issue, order: currentIndex }
            }
            return issue
          })
        } else {
          return issues.map((issue) => {
            if (issue.id.toString() === id) {
              return { ...issue, status: overContainer as any }
            }
            return issue
          })
        }
      })
    }

    setActiveId(null)
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div>
      </div>
    )
  }

  if (!project) {
    return <div>Project not found</div>
  }

  const activeIssue = activeId ? issues.find((issue) => issue.id.toString() === activeId) : null

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{project.name}</h1>
          <p className="text-gray-600 dark:text-gray-400">Board</p>
        </div>
        <div className="flex space-x-3">
          <button
            onClick={() => setShowInviteModal(true)}
            className="inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 text-sm font-medium rounded-lg shadow-sm text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
          >
            <UserPlusIcon className="h-5 w-5 mr-2" />
            Invite Developer
          </button>
          <button
            onClick={() => router.push(`/projects/${id}/issues/new`)}
            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-primary-600 hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 transition-colors"
          >
            <PlusIcon className="h-5 w-5 mr-2" />
            Create Issue
          </button>
        </div>
      </div>

      <DndContext
        sensors={sensors}
        onDragStart={handleDragStart}
        onDragOver={handleDragOver}
        onDragEnd={handleDragEnd}
      >
        <div className="flex space-x-6 overflow-x-auto pb-6">
          {COLUMNS.map((column) => (
            <div key={column.id} className="flex-shrink-0 w-80">
              <SortableContext
                items={getIssuesByStatus(column.id).map((issue) => issue.id.toString())}
                strategy={verticalListSortingStrategy}
              >
                <BoardColumn
                  id={column.id}
                  title={column.title}
                  issues={getIssuesByStatus(column.id)}
                />
              </SortableContext>
            </div>
          ))}
        </div>

        <DragOverlay>
          {activeIssue ? <IssueCard issue={activeIssue} isDragging /> : null}
        </DragOverlay>
      </DndContext>

      {/* Invite User Modal */}
      <InviteUserModal
        isOpen={showInviteModal}
        onClose={() => setShowInviteModal(false)}
        projectId={Number(id)}
        onUserInvited={fetchProjectAndIssues}
      />
    </div>
  )
}

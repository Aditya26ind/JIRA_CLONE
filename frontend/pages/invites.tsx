import { useState, useEffect } from 'react'
import api from '@/lib/api'
import { 
  EnvelopeIcon, 
  CheckIcon, 
  XMarkIcon,
  ClockIcon,
  UserGroupIcon
} from '@heroicons/react/24/outline'

interface Invite {
  id: number
  project: {
    id: number
    name: string
  }
  project_name: string
  invited_user: {
    id: number
    username: string
    first_name: string
    last_name: string
    email: string
  }
  invited_by: {
    id: number
    username: string
    first_name: string
    last_name: string
    email: string
  }
  status: 'pending' | 'accepted' | 'declined'
  created_at: string
  updated_at: string
}

export default function Invites() {
  const [receivedInvites, setReceivedInvites] = useState<Invite[]>([])
  const [sentInvites, setSentInvites] = useState<Invite[]>([])
  const [loading, setLoading] = useState(true)
  const [actionLoading, setActionLoading] = useState<number | null>(null)
  const [activeTab, setActiveTab] = useState<'received' | 'sent'>('received')

  useEffect(() => {
    fetchInvites()
  }, [])

  const fetchInvites = async () => {
    try {
      const [receivedResponse, sentResponse] = await Promise.all([
        api.get('/invites/received/'),
        api.get('/invites/sent/')
      ])
      
      setReceivedInvites(receivedResponse.data)
      setSentInvites(sentResponse.data)
    } catch (error) {
      console.error('Error fetching invites:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAcceptInvite = async (inviteId: number) => {
    setActionLoading(inviteId)
    try {
      await api.post(`/invites/${inviteId}/accept/`)
      fetchInvites() // Refresh the list
    } catch (error) {
      console.error('Error accepting invite:', error)
    } finally {
      setActionLoading(null)
    }
  }

  const handleDeclineInvite = async (inviteId: number) => {
    setActionLoading(inviteId)
    try {
      await api.post(`/invites/${inviteId}/decline/`)
      fetchInvites() // Refresh the list
    } catch (error) {
      console.error('Error declining invite:', error)
    } finally {
      setActionLoading(null)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending':
        return 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/20 dark:text-yellow-200'
      case 'accepted':
        return 'bg-green-100 text-green-800 dark:bg-green-900/20 dark:text-green-200'
      case 'declined':
        return 'bg-red-100 text-red-800 dark:bg-red-900/20 dark:text-red-200'
      default:
        return 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-200'
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'pending':
        return <ClockIcon className="h-4 w-4" />
      case 'accepted':
        return <CheckIcon className="h-4 w-4" />
      case 'declined':
        return <XMarkIcon className="h-4 w-4" />
      default:
        return null
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div>
      </div>
    )
  }

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="text-center">
        <div className="mx-auto h-16 w-16 bg-gradient-to-r from-primary-500 to-primary-600 rounded-full flex items-center justify-center shadow-lg mb-6">
          <EnvelopeIcon className="h-8 w-8 text-white" />
        </div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Project Invitations</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-400">
          Manage your project invitations and collaboration requests
        </p>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200 dark:border-gray-700">
        <nav className="-mb-px flex justify-center space-x-8">
          {[
            { key: 'received', label: 'Received', count: receivedInvites.length },
            { key: 'sent', label: 'Sent', count: sentInvites.length }
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as 'received' | 'sent')}
              className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                activeTab === tab.key
                  ? 'border-primary-500 text-primary-600 dark:text-primary-400'
                  : 'border-transparent text-gray-500 hover:text-gray-700 dark:text-gray-400 dark:hover:text-gray-300'
              }`}
            >
              {tab.label} ({tab.count})
            </button>
          ))}
        </nav>
      </div>

      {/* Content */}
      <div className="max-w-4xl mx-auto">
        {activeTab === 'received' ? (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center">
              <EnvelopeIcon className="h-5 w-5 mr-2" />
              Invitations Received
            </h2>
            {receivedInvites.length === 0 ? (
              <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
                <EnvelopeIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No pending invitations</h3>
                <p className="text-gray-500 dark:text-gray-400">
                  You don't have any pending project invitations at the moment.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {receivedInvites.map((invite) => (
                  <div
                    key={invite.id}
                    className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center mb-2">
                          <UserGroupIcon className="h-5 w-5 text-primary-500 mr-2" />
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                            {invite.project_name}
                          </h3>
                          <span className={`ml-3 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(invite.status)}`}>
                            {getStatusIcon(invite.status)}
                            <span className="ml-1 capitalize">{invite.status}</span>
                          </span>
                        </div>
                        <p className="text-gray-600 dark:text-gray-400 mb-4">
                          <strong>{invite.invited_by.first_name} {invite.invited_by.last_name}</strong> 
                          {' '}(@{invite.invited_by.username}) invited you to collaborate on this project.
                        </p>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          Invited {new Date(invite.created_at).toLocaleDateString()}
                        </div>
                      </div>
                      
                      {invite.status === 'pending' && (
                        <div className="flex space-x-3 ml-6">
                          <button
                            onClick={() => handleAcceptInvite(invite.id)}
                            disabled={actionLoading === invite.id}
                            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 transition-colors"
                          >
                            {actionLoading === invite.id ? (
                              <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                            ) : (
                              <CheckIcon className="h-4 w-4 mr-2" />
                            )}
                            Accept
                          </button>
                          <button
                            onClick={() => handleDeclineInvite(invite.id)}
                            disabled={actionLoading === invite.id}
                            className="inline-flex items-center px-4 py-2 border border-gray-300 dark:border-gray-600 text-sm font-medium rounded-lg text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary-500 disabled:opacity-50 transition-colors"
                          >
                            <XMarkIcon className="h-4 w-4 mr-2" />
                            Decline
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-gray-900 dark:text-white flex items-center">
              <UserGroupIcon className="h-5 w-5 mr-2" />
              Invitations Sent
            </h2>
            {sentInvites.length === 0 ? (
              <div className="text-center py-12 bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700">
                <UserGroupIcon className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">No sent invitations</h3>
                <p className="text-gray-500 dark:text-gray-400">
                  You haven't sent any project invitations yet.
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {sentInvites.map((invite) => (
                  <div
                    key={invite.id}
                    className="bg-white dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 shadow-sm"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1">
                        <div className="flex items-center mb-2">
                          <UserGroupIcon className="h-5 w-5 text-primary-500 mr-2" />
                          <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                            {invite.project_name}
                          </h3>
                          <span className={`ml-3 inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(invite.status)}`}>
                            {getStatusIcon(invite.status)}
                            <span className="ml-1 capitalize">{invite.status}</span>
                          </span>
                        </div>
                        <p className="text-gray-600 dark:text-gray-400 mb-4">
                          You invited <strong>{invite.invited_user.first_name} {invite.invited_user.last_name}</strong> 
                          {' '}(@{invite.invited_user.username}) to collaborate on this project.
                        </p>
                        <div className="text-sm text-gray-500 dark:text-gray-400">
                          Sent {new Date(invite.created_at).toLocaleDateString()}
                          {invite.status !== 'pending' && invite.updated_at !== invite.created_at && (
                            <span className="ml-4">
                              {invite.status === 'accepted' ? 'Accepted' : 'Declined'} {new Date(invite.updated_at).toLocaleDateString()}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

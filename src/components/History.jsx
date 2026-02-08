import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { getConversations, getDriverMatchingHistory } from '../services/api'

export default function History({ user }) {
  const [conversations, setConversations] = useState([])
  const [driverRequests, setDriverRequests] = useState([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('conversations')

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    try {
      const [conversationsRes, driverRequestsRes] = await Promise.all([
        getConversations(),
        getDriverMatchingHistory()
      ])
      
      setConversations(conversationsRes.data)
      setDriverRequests(driverRequestsRes.data)
    } catch (error) {
      console.error('Error loading history:', error)
    } finally {
      setLoading(false)
    }
  }

  const getAssistantIcon = (type) => {
    switch (type) {
      case 'legal': return '⚖️'
      case 'driver_matching': return '👥'
      case 'general_helper': return '🤖'
      default: return '🤖'
    }
  }

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-8">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Загрузка истории...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          История
        </h1>
        <p className="text-gray-600">
          Просмотр предыдущих диалогов и запросов
        </p>
      </div>

      {/* Tabs */}
      <div className="mb-6">
        <nav className="flex space-x-8">
          <button
            onClick={() => setActiveTab('conversations')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'conversations'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Диалоги с ИИ ({conversations.length})
          </button>
          <button
            onClick={() => setActiveTab('driver-requests')}
            className={`py-2 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'driver-requests'
                ? 'border-primary-500 text-primary-600'
                : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
          >
            Подбор водителей ({driverRequests.length})
          </button>
        </nav>
      </div>

      {/* Conversations Tab */}
      {activeTab === 'conversations' && (
        <div className="space-y-4">
          {conversations.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <div className="text-4xl mb-4">💬</div>
              <p>У вас пока нет диалогов</p>
              <Link
                to="/dashboard"
                className="inline-block mt-4 px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700"
              >
                Начать диалог
              </Link>
            </div>
          ) : (
            conversations.map((conversation) => (
              <Link
                key={conversation.id}
                to={`/chat/${conversation.assistant_type}/${conversation.id}`}
                className="block"
              >
                <div className="bg-white rounded-lg shadow-sm border hover:shadow-md transition-shadow p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-start space-x-3 flex-1">
                      <div className="text-2xl mt-1">
                        {getAssistantIcon(conversation.assistant_type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-medium text-gray-900 truncate">
                          {conversation.title || 'Диалог без названия'}
                        </h3>
                        <p className="text-sm text-gray-600 mt-1">
                          {conversation.assistant_type_display}
                        </p>
                        <p className="text-xs text-gray-400 mt-1">
                          {conversation.messages_count} сообщений
                        </p>
                      </div>
                    </div>
                    <div className="text-right text-sm text-gray-500">
                      <p>{new Date(conversation.updated_at).toLocaleDateString('ru-RU')}</p>
                      <p>{new Date(conversation.updated_at).toLocaleTimeString('ru-RU', {
                        hour: '2-digit',
                        minute: '2-digit'
                      })}</p>
                    </div>
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>
      )}

      {/* Driver Requests Tab */}
      {activeTab === 'driver-requests' && (
        <div className="space-y-4">
          {driverRequests.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              <div className="text-4xl mb-4">👥</div>
              <p>У вас пока нет запросов на подбор водителей</p>
              <Link
                to="/driver-matching"
                className="inline-block mt-4 px-4 py-2 bg-primary-600 text-white rounded-md hover:bg-primary-700"
              >
                Создать запрос
              </Link>
            </div>
          ) : (
            driverRequests.map((request) => (
              <div
                key={request.id}
                className="bg-white rounded-lg shadow-sm border p-4"
              >
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-start space-x-3 flex-1">
                    <div className="text-2xl mt-1">👥</div>
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg font-medium text-gray-900">
                        {request.route_type}
                      </h3>
                      <p className="text-sm text-gray-600 mt-1">
                        {request.dates}
                      </p>
                    </div>
                  </div>
                  <div className="text-right text-sm text-gray-500">
                    <p>{new Date(request.created_at).toLocaleDateString('ru-RU')}</p>
                    <p>{new Date(request.created_at).toLocaleTimeString('ru-RU', {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}</p>
                  </div>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-1">
                      Требования к водителю:
                    </h4>
                    <p className="text-sm text-gray-600">
                      {request.driver_requirements}
                    </p>
                  </div>
                  
                  <div>
                    <h4 className="text-sm font-medium text-gray-700 mb-1">
                      Рекомендации ИИ:
                    </h4>
                    <div className="text-sm text-gray-600 bg-gray-50 rounded-md p-3 max-h-40 overflow-y-auto">
                      <div className="whitespace-pre-wrap">
                        {request.ai_response}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  )
}
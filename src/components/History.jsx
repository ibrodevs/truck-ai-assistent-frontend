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
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-500 mx-auto"></div>
          <p className="mt-4 text-gray-300">Загрузка истории...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold gradient-text mb-2">
            История
          </h1>
          <p className="text-gray-400">
            Просмотр предыдущих диалогов и запросов
          </p>
        </div>

        {/* Tabs */}
        <div className="mb-6">
          <nav className="glass-effect rounded-xl p-1 inline-flex space-x-1">
            <button
              onClick={() => setActiveTab('conversations')}
              className={`py-2 px-6 rounded-lg font-medium text-sm transition-all ${
                activeTab === 'conversations'
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                  : 'text-gray-400 hover:text-white hover:bg-white/10'
              }`}
            >
              Диалоги с ИИ ({conversations.length})
            </button>
            <button
              onClick={() => setActiveTab('driver-requests')}
              className={`py-2 px-6 rounded-lg font-medium text-sm transition-all ${
                activeTab === 'driver-requests'
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                  : 'text-gray-400 hover:text-white hover:bg-white/10'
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
              <div className="glass-effect rounded-2xl p-12 text-center border border-white/10">
                <div className="text-6xl mb-4">💬</div>
                <p className="text-gray-300 mb-6">У вас пока нет диалогов</p>
                <Link
                  to="/dashboard"
                  className="inline-block px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl hover:from-purple-700 hover:to-blue-700 font-semibold transition-all transform hover:scale-105 shadow-lg shadow-purple-600/30"
                >
                  Начать диалог
                </Link>
              </div>
            ) : (
              conversations.map((conversation) => (
                <Link
                  key={conversation.id}
                  to={`/chat/${conversation.assistant_type}/${conversation.id}`}
                  className="block group"
                >
                  <div className="glass-effect rounded-xl p-5 border border-white/10 hover:border-purple-500/50 transition-all hover:shadow-lg hover:shadow-purple-600/20 hover:scale-[1.02]">
                    <div className="flex items-start justify-between">
                      <div className="flex items-start space-x-4 flex-1">
                        <div className="text-3xl mt-1">
                          {getAssistantIcon(conversation.assistant_type)}
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-lg font-semibold text-white truncate group-hover:text-purple-300 transition-colors">
                            {conversation.title || 'Диалог без названия'}
                          </h3>
                          <p className="text-sm text-gray-400 mt-1">
                            {conversation.assistant_type_display}
                          </p>
                          <p className="text-xs text-gray-500 mt-2 inline-flex items-center px-2 py-1 bg-purple-500/20 rounded-full">
                            {conversation.messages_count} сообщений
                          </p>
                        </div>
                      </div>
                      <div className="text-right text-sm text-gray-400">
                        <p>{new Date(conversation.updated_at).toLocaleDateString('ru-RU')}</p>
                        <p className="text-xs mt-1">{new Date(conversation.updated_at).toLocaleTimeString('ru-RU', {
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
              <div className="glass-effect rounded-2xl p-12 text-center border border-white/10">
                <div className="text-6xl mb-4">👥</div>
                <p className="text-gray-300 mb-6">У вас пока нет запросов на подбор водителей</p>
                <Link
                  to="/driver-matching"
                  className="inline-block px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl hover:from-green-700 hover:to-emerald-700 font-semibold transition-all transform hover:scale-105 shadow-lg shadow-green-600/30"
                >
                  Создать запрос
                </Link>
              </div>
            ) : (
              driverRequests.map((request) => (
                <div
                  key={request.id}
                  className="glass-effect rounded-xl p-5 border border-white/10 hover:border-green-500/50 transition-all hover:shadow-lg hover:shadow-green-600/20"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start space-x-4 flex-1">
                      <div className="text-3xl mt-1">👥</div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-lg font-semibold text-white">
                          {request.route_type}
                        </h3>
                        <p className="text-sm text-gray-400 mt-1">
                          {request.dates}
                        </p>
                      </div>
                    </div>
                    <div className="text-right text-sm text-gray-400">
                      <p>{new Date(request.created_at).toLocaleDateString('ru-RU')}</p>
                      <p className="text-xs mt-1">{new Date(request.created_at).toLocaleTimeString('ru-RU', {
                        hour: '2-digit',
                        minute: '2-digit'
                      })}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-3">
                    <div>
                      <h4 className="text-sm font-semibold text-purple-300 mb-2">
                        Требования к водителю:
                      </h4>
                      <p className="text-sm text-gray-300 bg-black/30 rounded-lg p-3">
                        {request.driver_requirements}
                      </p>
                    </div>
                    
                    <div>
                      <h4 className="text-sm font-semibold text-green-300 mb-2">
                        Рекомендации ИИ:
                      </h4>
                      <div className="text-sm text-gray-300 bg-black/30 rounded-lg p-3 max-h-40 overflow-y-auto">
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
    </div>
  )
}
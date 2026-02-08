import { useEffect, useState } from 'react'
import { useNotifications } from '../hooks/useNotifications'
import { Bell, BellRing, Check, Trash2, CheckCheck, Filter } from 'lucide-react'

export default function Notifications() {
  const { 
    notifications, 
    unreadCount, 
    markAsRead,
    fetchNotifications 
  } = useNotifications()
  
  const [filter, setFilter] = useState('all') // all, unread, read
  const [loading, setLoading] = useState(false)

  const filteredNotifications = notifications.filter(notification => {
    if (filter === 'unread') return !notification.is_read
    if (filter === 'read') return notification.is_read
    return true
  })

  const handleMarkAsRead = async (id) => {
    setLoading(true)
    try {
      await markAsRead(id)
      await fetchNotifications()
    } catch (error) {
      console.error('Error marking notification as read:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleMarkAllAsRead = async () => {
    setLoading(true)
    try {
      const unreadNotifications = notifications.filter(n => !n.is_read)
      await Promise.all(unreadNotifications.map(n => markAsRead(n.id)))
      await fetchNotifications()
    } catch (error) {
      console.error('Error marking all as read:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleNotificationClick = (notification) => {
    if (!notification.is_read) {
      handleMarkAsRead(notification.id)
    }
    if (notification.link) {
      window.location.href = notification.link
    }
  }

  const getNotificationIcon = (type) => {
    switch(type) {
      case 'match':
        return '🚛'
      case 'message':
        return '💬'
      case 'system':
        return '⚙️'
      case 'rating':
        return '⭐'
      default:
        return '📢'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 pt-20 pb-10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Заголовок */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-white mb-2">Уведомления</h1>
              <p className="text-gray-400">
                Управляйте вашими уведомлениями и оповещениями
              </p>
            </div>
            {unreadCount > 0 && (
              <button
                onClick={handleMarkAllAsRead}
                disabled={loading}
                className="flex items-center space-x-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <CheckCheck className="w-4 h-4" />
                <span className="text-sm font-medium">Прочитать все</span>
              </button>
            )}
          </div>

          {/* Статистика */}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-gray-800/50 backdrop-blur-xl rounded-xl border border-gray-700/50 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Всего</p>
                  <p className="text-2xl font-bold text-white">{notifications.length}</p>
                </div>
                <Bell className="w-8 h-8 text-gray-500" />
              </div>
            </div>
            <div className="bg-gray-800/50 backdrop-blur-xl rounded-xl border border-gray-700/50 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Непрочитанные</p>
                  <p className="text-2xl font-bold text-blue-400">{unreadCount}</p>
                </div>
                <BellRing className="w-8 h-8 text-blue-500 animate-pulse" />
              </div>
            </div>
            <div className="bg-gray-800/50 backdrop-blur-xl rounded-xl border border-gray-700/50 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Прочитанные</p>
                  <p className="text-2xl font-bold text-green-400">
                    {notifications.filter(n => n.is_read).length}
                  </p>
                </div>
                <Check className="w-8 h-8 text-green-500" />
              </div>
            </div>
          </div>

          {/* Фильтры */}
          <div className="flex items-center space-x-2 bg-gray-800/50 backdrop-blur-xl rounded-xl border border-gray-700/50 p-2">
            <Filter className="w-4 h-4 text-gray-400 ml-2" />
            <button
              onClick={() => setFilter('all')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'all'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-400 hover:text-white hover:bg-gray-700/50'
              }`}
            >
              Все
            </button>
            <button
              onClick={() => setFilter('unread')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'unread'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-400 hover:text-white hover:bg-gray-700/50'
              }`}
            >
              Непрочитанные
            </button>
            <button
              onClick={() => setFilter('read')}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                filter === 'read'
                  ? 'bg-blue-600 text-white'
                  : 'text-gray-400 hover:text-white hover:bg-gray-700/50'
              }`}
            >
              Прочитанные
            </button>
          </div>
        </div>

        {/* Список уведомлений */}
        <div className="space-y-3">
          {filteredNotifications.length === 0 ? (
            <div className="bg-gray-800/30 backdrop-blur-xl rounded-xl border border-gray-700/50 p-12 text-center">
              <Bell className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <p className="text-gray-400 text-lg">
                {filter === 'unread' && 'Нет непрочитанных уведомлений'}
                {filter === 'read' && 'Нет прочитанных уведомлений'}
                {filter === 'all' && 'У вас пока нет уведомлений'}
              </p>
            </div>
          ) : (
            filteredNotifications.map((notification) => (
              <div
                key={notification.id}
                onClick={() => handleNotificationClick(notification)}
                className={`bg-gray-800/50 backdrop-blur-xl rounded-xl border transition-all duration-200 cursor-pointer group ${
                  !notification.is_read
                    ? 'border-blue-500/30 hover:border-blue-500/50 bg-blue-500/5'
                    : 'border-gray-700/50 hover:border-gray-600/50'
                }`}
              >
                <div className="p-6">
                  <div className="flex items-start space-x-4">
                    {/* Иконка */}
                    <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center text-2xl ${
                      !notification.is_read
                        ? 'bg-blue-500/20'
                        : 'bg-gray-700/50'
                    }`}>
                      {getNotificationIcon(notification.notification_type)}
                    </div>

                    {/* Контент */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className={`text-lg font-semibold ${
                          !notification.is_read ? 'text-white' : 'text-gray-300'
                        }`}>
                          {notification.title}
                        </h3>
                        {!notification.is_read && (
                          <div className="flex-shrink-0 ml-2">
                            <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                          </div>
                        )}
                      </div>
                      <p className="text-gray-400 text-sm mb-3">
                        {notification.message}
                      </p>
                      <div className="flex items-center justify-between">
                        <p className="text-xs text-gray-500">
                          {new Date(notification.created_at).toLocaleString('ru-RU', {
                            day: 'numeric',
                            month: 'long',
                            year: 'numeric',
                            hour: '2-digit',
                            minute: '2-digit'
                          })}
                        </p>
                        {!notification.is_read && (
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              handleMarkAsRead(notification.id)
                            }}
                            disabled={loading}
                            className="flex items-center space-x-1 px-3 py-1 bg-blue-600/20 hover:bg-blue-600/30 text-blue-400 rounded-lg text-xs font-medium transition-colors disabled:opacity-50"
                          >
                            <Check className="w-3 h-3" />
                            <span>Отметить как прочитанное</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  )
}

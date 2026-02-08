import { useState, useEffect } from 'react'
import { 
  TrendingUp, 
  TrendingDown,
  Activity,
  Users,
  MessageSquare,
  Calendar,
  BarChart3,
  PieChart,
  Clock,
  CheckCircle2,
  Star
} from 'lucide-react'
import { getAnalyticsOverview, getAnalyticsActivity } from '../services/api'

export default function Analytics({ user }) {
  const [timeRange, setTimeRange] = useState('week')
  const [loading, setLoading] = useState(true)
  const [stats, setStats] = useState(null)
  const [activity, setActivity] = useState([])

  useEffect(() => {
    fetchAnalytics()
  }, [timeRange])

  const fetchAnalytics = async () => {
    try {
      setLoading(true)
      const [overviewRes, activityRes] = await Promise.all([
        getAnalyticsOverview(),
        getAnalyticsActivity(timeRange === 'week' ? 7 : timeRange === 'month' ? 30 : 90)
      ])
      
      setStats(overviewRes.data)
      setActivity(activityRes.data)
    } catch (error) {
      console.error('Error fetching analytics:', error)
    } finally {
      setLoading(false)
    }
  }

  if (loading || !stats) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="flex space-x-1 mb-4 justify-center">
            <div className="w-3 h-3 bg-cyan-500 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></div>
            <div className="w-3 h-3 bg-cyan-500 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></div>
            <div className="w-3 h-3 bg-cyan-500 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></div>
          </div>
          <p className="text-gray-300">Загрузка аналитики...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8 flex flex-col md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-4xl font-bold gradient-text mb-2">
              Аналитика
            </h1>
            <p className="text-gray-400">
              Статистика использования и производительность
            </p>
          </div>
          <div className="mt-4 md:mt-0">
            <select
              value={timeRange}
              onChange={(e) => setTimeRange(e.target.value)}
              className="px-4 py-2 bg-black/40 border border-gray-700 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600"
            >
              <option value="today">Сегодня</option>
              <option value="week">Неделя</option>
              <option value="month">Месяц</option>
              <option value="year">Год</option>
            </select>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="glass-effect rounded-xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-blue-500/20 rounded-xl">
                <MessageSquare className="w-6 h-6 text-blue-400" />
              </div>
              <div className={`flex items-center text-sm ${stats.recent_conversations >= stats.total_conversations / 2 ? 'text-green-400' : 'text-gray-400'}`}>
                <TrendingUp className="w-4 h-4 mr-1" />
                Активно
              </div>
            </div>
            <h3 className="text-2xl font-bold text-white mb-1">{stats.total_conversations}</h3>
            <p className="text-sm text-gray-400">Всего разговоров</p>
          </div>

          <div className="glass-effect rounded-xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-green-500/20 rounded-xl">
                <Activity className="w-6 h-6 text-green-400" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-white mb-1">{stats.total_messages}</h3>
            <p className="text-sm text-gray-400">Всего сообщений</p>
          </div>

          <div className="glass-effect rounded-xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-purple-500/20 rounded-xl">
                <Calendar className="w-6 h-6 text-purple-400" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-white mb-1">{stats.recent_conversations}</h3>
            <p className="text-sm text-gray-400">За последнюю неделю</p>
          </div>

          {stats.driver_rating ? (
            <div className="glass-effect rounded-xl p-6 border border-white/10">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-yellow-500/20 rounded-xl">
                  <Star className="w-6 h-6 text-yellow-400" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-1">
                {stats.driver_rating.average_rating.toFixed(1)}
              </h3>
              <p className="text-sm text-gray-400">Ваш рейтинг ({stats.driver_rating.total_ratings} оценок)</p>
            </div>
          ) : (
            <div className="glass-effect rounded-xl p-6 border border-white/10">
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-orange-500/20 rounded-xl">
                  <CheckCircle2 className="w-6 h-6 text-orange-400" />
                </div>
              </div>
              <h3 className="text-2xl font-bold text-white mb-1">{stats.unread_notifications}</h3>
              <p className="text-sm text-gray-400">Непрочитанные уведомления</p>
            </div>
          )}
        </div>

        {/* Assistant Statistics */}
        <div className="glass-effect rounded-xl p-6 border border-white/10 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-white">Использование ассистентов</h3>
            <PieChart className="w-5 h-5 text-gray-400" />
          </div>
          <div className="space-y-4">
            {stats.assistant_stats.map((assistant, index) => {
              const colors = {
                'legal': 'from-blue-500 to-cyan-500',
                'driver_matching': 'from-green-500 to-emerald-500',
                'general_helper': 'from-purple-500 to-pink-500'
              }
              const maxSessions = Math.max(...stats.assistant_stats.map(a => a.sessions))
              return (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-300">{assistant.name}</span>
                    <span className="text-white font-semibold">{assistant.sessions} сессий</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="flex-1 h-2 bg-gray-800 rounded-full overflow-hidden">
                      <div 
                        className={`h-full bg-gradient-to-r ${colors[assistant.type]}`}
                        style={{ width: `${maxSessions > 0 ? (assistant.sessions / maxSessions) * 100 : 0}%` }}
                      />
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
        {/* Activity Chart */}
        <div className="glass-effect rounded-xl p-6 border border-white/10 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-xl font-bold text-white">Активность за период</h3>
            <BarChart3 className="w-5 h-5 text-gray-400" />
          </div>
          <div className="space-y-3">
            {activity.map((day, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-black/40 rounded-lg">
                <div className="flex items-center space-x-3">
                  <Calendar className="w-4 h-4 text-gray-400" />
                  <span className="text-sm text-gray-300">{day.date}</span>
                </div>
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-blue-400">{day.conversations} разговоров</span>
                  <span className="text-sm text-green-400">{day.messages} сообщений</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
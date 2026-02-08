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
  CheckCircle2
} from 'lucide-react'

export default function Analytics({ user }) {
  const [timeRange, setTimeRange] = useState('week')
  const [stats, setStats] = useState({
    totalSessions: 145,
    totalMessages: 892,
    avgResponseTime: '2.3',
    satisfactionRate: 94,
    growth: {
      sessions: 12.5,
      messages: 8.3,
      satisfaction: 2.1
    }
  })

  const assistantStats = [
    { type: 'legal', name: 'Юридический', sessions: 58, satisfaction: 96, color: 'from-blue-500 to-cyan-500' },
    { type: 'driver_matching', name: 'Подбор водителей', sessions: 62, satisfaction: 93, color: 'from-green-500 to-emerald-500' },
    { type: 'general', name: 'Общий помощник', sessions: 25, satisfaction: 92, color: 'from-purple-500 to-pink-500' }
  ]

  const recentActivity = [
    { date: '08.02.2026', sessions: 23, messages: 145 },
    { date: '07.02.2026', sessions: 19, messages: 132 },
    { date: '06.02.2026', sessions: 21, messages: 128 },
    { date: '05.02.2026', sessions: 18, messages: 115 },
    { date: '04.02.2026', sessions: 20, messages: 122 },
  ]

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
              <div className={`flex items-center text-sm ${stats.growth.sessions >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {stats.growth.sessions >= 0 ? <TrendingUp className="w-4 h-4 mr-1" /> : <TrendingDown className="w-4 h-4 mr-1" />}
                {Math.abs(stats.growth.sessions)}%
              </div>
            </div>
            <h3 className="text-2xl font-bold text-white mb-1">{stats.totalSessions}</h3>
            <p className="text-sm text-gray-400">Всего сессий</p>
          </div>

          <div className="glass-effect rounded-xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-green-500/20 rounded-xl">
                <Activity className="w-6 h-6 text-green-400" />
              </div>
              <div className={`flex items-center text-sm ${stats.growth.messages >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {stats.growth.messages >= 0 ? <TrendingUp className="w-4 h-4 mr-1" /> : <TrendingDown className="w-4 h-4 mr-1" />}
                {Math.abs(stats.growth.messages)}%
              </div>
            </div>
            <h3 className="text-2xl font-bold text-white mb-1">{stats.totalMessages}</h3>
            <p className="text-sm text-gray-400">Сообщений</p>
          </div>

          <div className="glass-effect rounded-xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-purple-500/20 rounded-xl">
                <Clock className="w-6 h-6 text-purple-400" />
              </div>
              <span className="text-sm text-gray-400">сек</span>
            </div>
            <h3 className="text-2xl font-bold text-white mb-1">{stats.avgResponseTime}</h3>
            <p className="text-sm text-gray-400">Среднее время ответа</p>
          </div>

          <div className="glass-effect rounded-xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-4">
              <div className="p-3 bg-cyan-500/20 rounded-xl">
                <CheckCircle2 className="w-6 h-6 text-cyan-400" />
              </div>
              <div className={`flex items-center text-sm ${stats.growth.satisfaction >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {stats.growth.satisfaction >= 0 ? <TrendingUp className="w-4 h-4 mr-1" /> : <TrendingDown className="w-4 h-4 mr-1" />}
                {Math.abs(stats.growth.satisfaction)}%
              </div>
            </div>
            <h3 className="text-2xl font-bold text-white mb-1">{stats.satisfactionRate}%</h3>
            <p className="text-sm text-gray-400">Удовлетворенность</p>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Assistant Performance */}
          <div className="glass-effect rounded-xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white">Производительность ассистентов</h3>
              <PieChart className="w-5 h-5 text-gray-400" />
            </div>
            <div className="space-y-4">
              {assistantStats.map((assistant, index) => (
                <div key={index} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-gray-300">{assistant.name}</span>
                    <span className="text-white font-semibold">{assistant.sessions} сессий</span>
                  </div>
                  <div className="flex items-center space-x-3">
                    <div className="flex-1 h-2 bg-gray-800 rounded-full overflow-hidden">
                      <div 
                        className={`h-full bg-linear-to-r ${assistant.color}`}
                        style={{ width: `${(assistant.sessions / stats.totalSessions) * 100}%` }}
                      />
                    </div>
                    <span className="text-sm text-green-400">{assistant.satisfaction}%</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity */}
          <div className="glass-effect rounded-xl p-6 border border-white/10">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold text-white">Активность за период</h3>
              <BarChart3 className="w-5 h-5 text-gray-400" />
            </div>
            <div className="space-y-3">
              {recentActivity.map((day, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-black/40 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span className="text-sm text-gray-300">{day.date}</span>
                  </div>
                  <div className="flex items-center space-x-4">
                    <span className="text-sm text-blue-400">{day.sessions} сессий</span>
                    <span className="text-sm text-green-400">{day.messages} сообщений</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Additional Info */}
        <div className="glass-effect rounded-xl p-6 border border-white/10">
          <h3 className="text-xl font-bold text-white mb-4">Популярные запросы</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { query: 'Юридические документы', count: 45 },
              { query: 'Подбор водителей на международные рейсы', count: 38 },
              { query: 'Маршруты доставки', count: 32 },
              { query: 'Требования к водителям', count: 28 },
              { query: 'Штрафы и нарушения', count: 24 },
              { query: 'График работы водителей', count: 21 }
            ].map((item, index) => (
              <div key={index} className="p-4 bg-black/40 rounded-xl border border-gray-700">
                <div className="flex items-start justify-between mb-2">
                  <p className="text-sm text-gray-300 flex-1">{item.query}</p>
                  <span className="text-xs text-purple-400 font-semibold ml-2">{item.count}</span>
                </div>
                <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-linear-to-r from-purple-600 to-blue-600"
                    style={{ width: `${(item.count / 45) * 100}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

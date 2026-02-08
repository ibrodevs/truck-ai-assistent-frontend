import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { 
  Bot, 
  Scale, 
  Users, 
  HelpCircle, 
  FileText, 
  History, 
  Bell, 
  ChevronRight,
  TrendingUp,
  Shield,
  Calendar,
  Activity
} from 'lucide-react'
import { ROLE_ASSISTANT_ACCESS } from '../utils/constants'
import AvailabilityCalendar from './AvailabilityCalendar'

export default function Dashboard({ user }) {
  const [greeting, setGreeting] = useState('')
  const [activeNotification, setActiveNotification] = useState(true)
  const [stats, setStats] = useState({
    sessions: 12,
    resolved: 8,
    efficiency: '85%'
  })
  const navigate = useNavigate()

  const allAssistants = [
    {
      type: 'legal',
      title: 'Юридический ассистент',
      description: 'Вопросы по документам, штрафам и правовым аспектам перевозок',
      icon: <Scale className="w-7 h-7" />,
      gradient: 'from-blue-500 via-cyan-500 to-blue-600',
      bgGradient: 'bg-gradient-to-br from-blue-500/10 via-cyan-500/5 to-blue-600/10',
      stats: { questions: 42, accuracy: '98%' }
    },
    {
      type: 'driver_matching',
      title: 'Подбор водителей',
      description: 'Помощь в поиске и подборе водителей для маршрутов',
      icon: <Users className="w-7 h-7" />,
      gradient: 'from-emerald-500 via-green-500 to-emerald-600',
      bgGradient: 'bg-gradient-to-br from-emerald-500/10 via-green-500/5 to-emerald-600/10',
      stats: { matches: 156, success: '92%' },
      roles: ['dispatcher', 'admin'] // Доступно только для диспетчеров и админов
    },
    {
      type: 'general_helper',
      title: 'Общий помощник',
      description: 'Планирование задач и общие вопросы по логистике',
      icon: <Bot className="w-7 h-7" />,
      gradient: 'from-purple-500 via-pink-500 to-purple-600',
      bgGradient: 'bg-gradient-to-br from-purple-500/10 via-pink-500/5 to-purple-600/10',
      stats: { tasks: 89, efficiency: '94%' }
    }
  ]

  // Фильтруем ассистентов в зависимости от роли пользователя
  const userRole = user?.profile?.role || user?.role || 'trucker'
  const allowedAssistantTypes = ROLE_ASSISTANT_ACCESS[userRole] || ROLE_ASSISTANT_ACCESS.trucker
  const assistants = allAssistants.filter(assistant => allowedAssistantTypes.includes(assistant.type))

  const allQuickActions = [
    {
      title: 'Форма подбора водителей',
      description: 'Структурированный запрос на подбор',
      icon: <FileText className="w-6 h-6" />,
      path: '/driver-matching',
      color: 'text-emerald-400',
      bg: 'bg-emerald-500/10',
      border: 'border-emerald-500/20',
      roles: ['dispatcher', 'admin']
    },
    {
      title: 'История диалогов',
      description: 'Просмотр предыдущих сессий',
      icon: <History className="w-6 h-6" />,
      path: '/history',
      color: 'text-blue-400',
      bg: 'bg-blue-500/10',
      border: 'border-blue-500/20',
      roles: ['trucker', 'dispatcher', 'admin']
    },
    {
      title: 'Аналитика работы',
      description: 'Отчеты и статистика',
      icon: <TrendingUp className="w-6 h-6" />,
      path: '/analytics',
      color: 'text-purple-400',
      bg: 'bg-purple-500/10',
      border: 'border-purple-500/20',
      roles: ['trucker', 'dispatcher', 'admin']
    },
    {
      title: 'Календарь задач',
      description: 'Планирование перевозок',
      icon: <Calendar className="w-6 h-6" />,
      path: '/calendar',
      color: 'text-amber-400',
      bg: 'bg-amber-500/10',
      border: 'border-amber-500/20',
      roles: ['trucker', 'dispatcher', 'admin']
    }
  ]

  // Фильтруем быстрые действия по роли
  const quickActions = allQuickActions.filter(action => action.roles.includes(userRole))

  useEffect(() => {
    const hour = new Date().getHours()
    if (hour < 12) setGreeting('Доброе утро')
    else if (hour < 18) setGreeting('Добрый день')
    else setGreeting('Добрый вечер')

    // Анимация появления элементов
    const timer = setTimeout(() => {
      document.querySelectorAll('.fade-in').forEach(el => {
        el.classList.add('opacity-100', 'translate-y-0')
      })
    }, 100)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900">
      {/* Анимированный фон */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[800px] h-[800px] bg-gradient-to-r from-blue-900/5 via-transparent to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-[800px] h-[800px] bg-gradient-to-l from-purple-900/5 via-transparent to-transparent rounded-full blur-3xl"></div>
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-transparent">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:60px_60px]"></div>
        </div>
      </div>

      <div className="relative z-10 p-4 md:p-6 lg:p-8">
        <div className="max-w-7xl mx-auto">
          {/* Шапка */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-6 mb-8">
            <div className="fade-in opacity-0 translate-y-4 transition-all duration-700">
              <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-900/30 to-purple-900/30 rounded-full border border-gray-700/50 backdrop-blur-sm mb-4">
                <div className="w-2 h-2 bg-emerald-400 rounded-full mr-2 animate-pulse"></div>
                <span className="text-sm font-medium text-gray-300">
                  {greeting}, {user.user.first_name || user.user.username} 👋
                </span>
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-4">
                <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent">
                  Панель управления
                </span>
              </h1>
              <p className="text-lg text-gray-400">
                Управляйте логистикой с помощью ИИ-ассистентов
              </p>
            </div>

            {/* Статистика */}
            <div className="fade-in opacity-0 translate-y-4 transition-all duration-700 delay-200">
              <div className="grid grid-cols-3 gap-4 bg-gray-900/50 backdrop-blur-sm rounded-2xl border border-gray-700/50 p-4">
                {[
                  { label: 'Сессий', value: stats.sessions, icon: <Activity className="w-4 h-4" />, color: 'text-blue-400' },
                  { label: 'Решено', value: stats.resolved, icon: <Shield className="w-4 h-4" />, color: 'text-emerald-400' },
                  { label: 'Эффективность', value: stats.efficiency, icon: <TrendingUp className="w-4 h-4" />, color: 'text-purple-400' }
                ].map((stat, index) => (
                  <div key={index} className="text-center p-3">
                    <div className={`inline-flex items-center justify-center w-10 h-10 ${stat.color.replace('text-', 'bg-')}/10 rounded-xl mb-2`}>
                      <div className={stat.color}>
                        {stat.icon}
                      </div>
                    </div>
                    <div className="text-2xl font-bold text-white mb-1">{stat.value}</div>
                    <div className="text-xs text-gray-400">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Основной контент */}
          <div className="fade-in opacity-0 translate-y-4 transition-all duration-700 delay-300">
            <div className="mb-8">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold text-white flex items-center">
                  <Bot className="w-6 h-6 mr-3 text-cyan-400" />
                  ИИ-ассистенты
                </h2>
                <div className="text-sm text-gray-400">
                  Выберите помощника для работы
                </div>
              </div>

              <div className={`grid grid-cols-1 ${assistants.length === 2 ? 'md:grid-cols-2' : 'md:grid-cols-2 lg:grid-cols-3'} gap-6`}>
                {assistants.map((assistant, index) => (
                  <Link
                    key={assistant.type}
                    to={`/chat/${assistant.type}`}
                    className="group relative"
                  >
                    {/* Эффект свечения */}
                    <div className={`absolute -inset-0.5 bg-gradient-to-r ${assistant.gradient} rounded-2xl blur opacity-20 group-hover:opacity-40 transition duration-500`}></div>
                    
                    <div className={`relative ${assistant.bgGradient} rounded-2xl p-6 border border-gray-700/50 backdrop-blur-sm overflow-hidden`}>
                      {/* Анимированный фон */}
                      <div className="absolute inset-0 opacity-5">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-white/10 to-transparent rounded-full -translate-y-16 translate-x-16"></div>
                      </div>

                      <div className="relative">
                        <div className="flex items-start justify-between mb-6">
                          <div className={`bg-gradient-to-br ${assistant.gradient} rounded-xl w-14 h-14 flex items-center justify-center text-white shadow-lg shadow-current/30`}>
                            {assistant.icon}
                          </div>
                          <div className="opacity-0 group-hover:opacity-100 transition-all duration-300 transform group-hover:translate-x-1">
                            <ChevronRight className="w-6 h-6 text-white/60" />
                          </div>
                        </div>
                        
                        <h3 className="text-xl font-bold text-white mb-3 group-hover:text-gray-100 transition-colors">
                          {assistant.title}
                        </h3>
                        <p className="text-gray-400 text-sm leading-relaxed mb-4">
                          {assistant.description}
                        </p>
                        
                        {/* Статистика */}
                        <div className="flex items-center justify-between pt-4 border-t border-gray-700/50">
                          <div className="flex items-center space-x-4">
                            {Object.entries(assistant.stats).map(([key, value]) => (
                              <div key={key} className="text-center">
                                <div className="text-lg font-bold text-white">{value}</div>
                                <div className="text-xs text-gray-500 capitalize">{key}</div>
                              </div>
                            ))}
                          </div>
                          <span className="inline-flex items-center text-sm font-medium text-gray-300 group-hover:text-white transition-colors">
                            Начать
                            <ChevronRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            </div>
          </div>

          {/* Быстрые действия */}
          <div className="fade-in opacity-0 translate-y-4 transition-all duration-700 delay-400 mb-8">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
              <Activity className="w-6 h-6 mr-3 text-emerald-400" />
              Быстрые действия
            </h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {quickActions.map((action, index) => (
                <Link
                  key={index}
                  to={action.path}
                  className="group h-full"
                >
                  <div className={`relative h-full min-h-[140px] ${action.bg} ${action.border} backdrop-blur-sm rounded-xl p-5 border transition-all duration-300 hover:scale-[1.02] hover:shadow-xl hover:shadow-current/10 overflow-hidden flex items-center`}>
                    {/* Анимированный фон при наведении */}
                    <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/5 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
                    
                    <div className="relative w-full">
                      <div className="flex items-center">
                        <div className={`${action.bg} ${action.color.replace('text-', 'bg-')}/20 rounded-lg w-12 h-12 flex items-center justify-center mr-4 flex-shrink-0`}>
                          <div className={action.color}>
                            {action.icon}
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-bold text-white mb-1 group-hover:text-gray-100 transition-colors">
                            {action.title}
                          </h3>
                          <p className="text-sm text-gray-400 line-clamp-2">{action.description}</p>
                        </div>
                        <ChevronRight className={`w-5 h-5 ${action.color} opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all flex-shrink-0 ml-2`} />
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Календарь доступности для водителей */}
          {userRole === 'trucker' && (
            <div className="fade-in opacity-0 translate-y-4 transition-all duration-700 delay-500 mb-8">
              <AvailabilityCalendar />
            </div>
          )}
          {/* Важное уведомление */}
          {activeNotification && (
            <div className="fade-in opacity-0 translate-y-4 transition-all duration-700 delay-500">
              <div className="relative overflow-hidden rounded-2xl border border-yellow-500/30 bg-gradient-to-r from-yellow-500/5 via-amber-500/5 to-yellow-500/5 backdrop-blur-sm">
                {/* Анимация фона */}
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-yellow-500/10 to-transparent animate-shimmer"></div>
                
                <div className="relative p-6">
                  <div className="flex items-start">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-yellow-500/20 rounded-xl flex items-center justify-center">
                        <Bell className="w-6 h-6 text-yellow-400" />
                      </div>
                    </div>
                    <div className="ml-4 flex-1">
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-lg font-semibold text-yellow-300 mb-2">
                            Важное уведомление
                          </h3>
                          <p className="text-gray-300 leading-relaxed">
                            Все ответы ИИ-ассистентов носят информационный характер и не являются 
                            юридической консультацией. Для получения профессиональной консультации 
                            обратитесь к специалистам.
                          </p>
                        </div>
                        <button
                          onClick={() => setActiveNotification(false)}
                          className="ml-4 p-2 hover:bg-yellow-500/10 rounded-lg transition-colors"
                        >
                          <svg className="w-5 h-5 text-yellow-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                      <div className="mt-4 pt-4 border-t border-yellow-500/20">
                        <div className="flex items-center text-sm text-yellow-400/80">
                          <Shield className="w-4 h-4 mr-2" />
                          Информация проверена командой AI Truck Assistant
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Глобальные стили для анимаций */}
      <style jsx>{`
        @keyframes shimmer {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
        
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
        
        .fade-in {
          opacity: 0;
          transform: translateY(20px);
          transition: all 0.7s ease-out;
        }
        
        .fade-in.opacity-100 {
          opacity: 1;
          transform: translateY(0);
        }
      `}</style>
    </div>
  )
}
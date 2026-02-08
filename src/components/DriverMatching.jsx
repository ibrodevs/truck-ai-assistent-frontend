import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { submitDriverMatching } from '../services/api'
import { Shield, AlertCircle } from 'lucide-react'

export default function DriverMatching({ user }) {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    route_type: '',
    driver_requirements: '',
    dates: ''
  })
  const [response, setResponse] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Проверка прав доступа
  useEffect(() => {
    const userRole = user?.profile?.role || user?.role || 'trucker'
    if (userRole === 'trucker') {
      // Перенаправляем водителей на панель управления
      navigate('/dashboard')
    }
  }, [user, navigate])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const result = await submitDriverMatching(formData)
      setResponse(result.data)
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Ошибка при обработке запроса'
      setError(errorMessage)
      console.error('Error:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleReset = () => {
    setFormData({
      route_type: '',
      driver_requirements: '',
      dates: ''
    })
    setResponse(null)
    setError('')
  }

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold gradient-text mb-2">
            Подбор водителей
          </h1>
          <p className="text-gray-400">
            Заполните форму, и ИИ поможет вам с рекомендациями по подбору водителей
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Форма */}
          <div className="glass-effect rounded-2xl p-6 border border-white/10">
            <div className="flex items-center mb-6">
              <div className="bg-gradient-to-br from-green-500 to-emerald-500 rounded-xl w-10 h-10 flex items-center justify-center mr-3">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-white">
                Параметры поиска
              </h2>
            </div>
          
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="route_type" className="block text-sm font-medium text-gray-300 mb-2">
                  Тип маршрута
                </label>
                <input
                  type="text"
                  id="route_type"
                  name="route_type"
                  value={formData.route_type}
                  onChange={handleChange}
                  placeholder="Например: Международный маршрут, Городские перевозки"
                  required
                  className="w-full px-4 py-3 bg-black/40 border border-gray-700 text-white placeholder-gray-500 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent transition-all"
                />
              </div>

              <div>
                <label htmlFor="driver_requirements" className="block text-sm font-medium text-gray-300 mb-2">
                  Требования к водителю
                </label>
                <textarea
                  id="driver_requirements"
                  name="driver_requirements"
                  value={formData.driver_requirements}
                  onChange={handleChange}
                  placeholder="Опыт работы, категории прав, знание языков, особые навыки..."
                  required
                  rows={4}
                  className="w-full px-4 py-3 bg-black/40 border border-gray-700 text-white placeholder-gray-500 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent transition-all resize-none"
                />
              </div>

              <div>
                <label htmlFor="dates" className="block text-sm font-medium text-gray-300 mb-2">
                  Даты и график работы
                </label>
                <input
                  type="text"
                  id="dates"
                  name="dates"
                  value={formData.dates}
                  onChange={handleChange}
                  placeholder="Например: с 1 марта, 2 недели в рейсе / неделя дома"
                  required
                  className="w-full px-4 py-3 bg-black/40 border border-gray-700 text-white placeholder-gray-500 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent transition-all"
                />
              </div>

              {error && (
                <div className="bg-red-500/10 border border-red-500/30 text-red-400 px-4 py-3 rounded-xl backdrop-blur-sm">
                  {error}
                </div>
              )}

              <div className="flex space-x-3">
                <button
                  type="submit"
                  disabled={loading}
                  className="flex-1 bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white py-3 px-4 rounded-xl font-semibold focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 focus:ring-offset-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-all transform hover:scale-[1.02] shadow-lg shadow-green-600/30"
                >
                  {loading ? (
                    <div className="flex items-center justify-center">
                      <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                      Анализируем...
                    </div>
                  ) : (
                    'Найти рекомендации'
                  )}
                </button>
              
                {response && (
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-6 py-3 border border-gray-600 text-gray-300 rounded-xl hover:bg-white/10 hover:border-gray-500 font-medium focus:outline-none focus:ring-2 focus:ring-gray-500 transition-all"
                  >
                    Новый запрос
                  </button>
                )}
              </div>
            </form>
          </div>

          {/* Результат */}
          <div className="glass-effect rounded-2xl p-6 border border-white/10">
            <div className="flex items-center mb-6">
              <div className="bg-gradient-to-br from-purple-500 to-blue-500 rounded-xl w-10 h-10 flex items-center justify-center mr-3">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
                </svg>
              </div>
              <h2 className="text-xl font-bold text-white">
                Рекомендации ИИ
              </h2>
            </div>
          
            {!response && !loading && (
              <div className="text-center text-gray-400 py-12">
                <div className="text-6xl mb-4">👥</div>
                <p className="max-w-sm mx-auto">Заполните форму слева, чтобы получить рекомендации по подбору водителей</p>
              </div>
            )}

            {loading && (
              <div className="flex flex-col items-center justify-center py-12">
                <div className="flex space-x-1 mb-4">
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></div>
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></div>
                  <div className="w-3 h-3 bg-green-400 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></div>
                </div>
                <span className="text-gray-300">Анализируем ваш запрос...</span>
              </div>
            )}

            {response && (
              <div className="space-y-4">
                <div className="bg-green-500/10 border border-green-500/30 rounded-xl p-4 backdrop-blur-sm">
                  <h3 className="font-semibold text-green-300 mb-3">
                    Результат анализа
                  </h3>
                  <div className="text-sm text-gray-300 space-y-1">
                    <p><strong className="text-green-400">Маршрут:</strong> {response.route_type}</p>
                    <p><strong className="text-green-400">Дата создания:</strong> {new Date(response.created_at).toLocaleDateString('ru-RU')}</p>
                  </div>
                </div>
              
                <div className="bg-black/30 rounded-xl p-4 max-h-96 overflow-y-auto">
                  <div className="whitespace-pre-wrap text-gray-200 leading-relaxed">
                    {response.ai_response}
                  </div>
                </div>
              
                <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-4 backdrop-blur-sm">
                  <div className="flex items-start">
                    <div className="flex-shrink-0 mr-3">
                      <div className="w-8 h-8 bg-yellow-500/20 rounded-full flex items-center justify-center">
                        <span className="text-yellow-400">⚠️</span>
                      </div>
                    </div>
                    <p className="text-sm text-yellow-300">
                      Данные рекомендации носят информационный характер. 
                      Окончательное решение о найме принимайте на основе собственной оценки кандидатов.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
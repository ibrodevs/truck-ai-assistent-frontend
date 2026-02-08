import { useState } from 'react'
import { submitDriverMatching } from '../services/api'

export default function DriverMatching({ user }) {
  const [formData, setFormData] = useState({
    route_type: '',
    driver_requirements: '',
    dates: ''
  })
  const [response, setResponse] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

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
      setError('Ошибка при обработке запроса')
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
    <div className="max-w-4xl mx-auto px-4 py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Подбор водителей
        </h1>
        <p className="text-gray-600">
          Заполните форму, и ИИ поможет вам с рекомендациями по подбору водителей
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Форма */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Параметры поиска
          </h2>
          
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="route_type" className="block text-sm font-medium text-gray-700 mb-2">
                Тип маршрута
              </label>
              <input
                type="text"
                id="route_type"
                name="route_type"
                value={formData.route_type}
                onChange={handleChange}
                placeholder="Например: Международный маршрут, Городские перевозки, Дальние рейсы"
                required
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>

            <div>
              <label htmlFor="driver_requirements" className="block text-sm font-medium text-gray-700 mb-2">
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
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>

            <div>
              <label htmlFor="dates" className="block text-sm font-medium text-gray-700 mb-2">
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
                className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              />
            </div>

            {error && (
              <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
                {error}
              </div>
            )}

            <div className="flex space-x-4">
              <button
                type="submit"
                disabled={loading}
                className="flex-1 bg-primary-600 text-white py-2 px-4 rounded-md hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-50"
              >
                {loading ? 'Анализируем...' : 'Найти рекомендации'}
              </button>
              
              {response && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                >
                  Новый запрос
                </button>
              )}
            </div>
          </form>
        </div>

        {/* Результат */}
        <div className="bg-white rounded-lg shadow-md p-6">
          <h2 className="text-xl font-semibold text-gray-900 mb-4">
            Рекомендации ИИ
          </h2>
          
          {!response && !loading && (
            <div className="text-center text-gray-500 py-8">
              <div className="text-4xl mb-4">👥</div>
              <p>Заполните форму слева, чтобы получить рекомендации по подбору водителей</p>
            </div>
          )}

          {loading && (
            <div className="flex items-center justify-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-500"></div>
              <span className="ml-3">Анализируем ваш запрос...</span>
            </div>
          )}

          {response && (
            <div className="space-y-4">
              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <h3 className="font-medium text-green-800 mb-2">
                  Результат анализа
                </h3>
                <div className="text-sm text-green-700">
                  <p><strong>Маршрут:</strong> {response.route_type}</p>
                  <p><strong>Дата создания:</strong> {new Date(response.created_at).toLocaleDateString('ru-RU')}</p>
                </div>
              </div>
              
              <div className="prose max-w-none">
                <div className="whitespace-pre-wrap text-gray-700">
                  {response.ai_response}
                </div>
              </div>
              
              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                <div className="flex">
                  <div className="flex-shrink-0">
                    <span className="text-yellow-400">⚠️</span>
                  </div>
                  <div className="ml-3">
                    <p className="text-sm text-yellow-700">
                      Данные рекомендации носят информационный характер. 
                      Окончательное решение о найме принимайте на основе собственной оценки кандидатов.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
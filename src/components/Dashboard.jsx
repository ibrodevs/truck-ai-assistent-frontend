import { Link } from 'react-router-dom'

export default function Dashboard({ user }) {
  const assistants = [
    {
      type: 'legal',
      title: 'Юридический ассистент',
      description: 'Вопросы по документам, штрафам и правовым аспектам перевозок',
      icon: '⚖️',
      color: 'bg-blue-500'
    },
    {
      type: 'driver_matching',
      title: 'Подбор водителей',
      description: 'Помощь в поиске и подборе водителей для маршрутов',
      icon: '👥',
      color: 'bg-green-500'
    },
    {
      type: 'general_helper',
      title: 'Общий помощник',
      description: 'Планирование задач и общие вопросы по логистике',
      icon: '🤖',
      color: 'bg-purple-500'
    }
  ]

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">
          Добро пожаловать, {user.user.first_name || user.user.username}!
        </h1>
        <p className="text-lg text-gray-600">
          Выберите ИИ-ассистента для работы
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {assistants.map((assistant) => (
          <Link
            key={assistant.type}
            to={`/chat/${assistant.type}`}
            className="block"
          >
            <div className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 p-6 h-full border-l-4 border-transparent hover:border-primary-500">
              <div className="flex items-center mb-4">
                <div className={`${assistant.color} rounded-full w-12 h-12 flex items-center justify-center text-2xl mr-4`}>
                  {assistant.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900">
                  {assistant.title}
                </h3>
              </div>
              <p className="text-gray-600">
                {assistant.description}
              </p>
              <div className="mt-4">
                <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-primary-100 text-primary-800">
                  Начать чат →
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>

      <div className="mt-12 bg-white rounded-lg shadow-md p-6">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">
          Дополнительные возможности
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Link
            to="/driver-matching"
            className="flex items-center p-4 border-2 border-gray-200 rounded-lg hover:border-primary-300 transition-colors"
          >
            <div className="bg-green-100 rounded-full w-10 h-10 flex items-center justify-center text-green-600 mr-3">
              📋
            </div>
            <div>
              <h3 className="font-medium text-gray-900">Форма подбора водителей</h3>
              <p className="text-sm text-gray-600">Структурированный запрос на подбор</p>
            </div>
          </Link>
          
          <Link
            to="/history"
            className="flex items-center p-4 border-2 border-gray-200 rounded-lg hover:border-primary-300 transition-colors"
          >
            <div className="bg-blue-100 rounded-full w-10 h-10 flex items-center justify-center text-blue-600 mr-3">
              📚
            </div>
            <div>
              <h3 className="font-medium text-gray-900">История диалогов</h3>
              <p className="text-sm text-gray-600">Просмотр предыдущих сессий</p>
            </div>
          </Link>
        </div>
      </div>

      <div className="mt-8 bg-yellow-50 border border-yellow-200 rounded-lg p-4">
        <div className="flex">
          <div className="flex-shrink-0">
            <span className="text-yellow-400 text-xl">⚠️</span>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-yellow-800">
              Важное уведомление
            </h3>
            <div className="mt-2 text-sm text-yellow-700">
              <p>
                Все ответы ИИ-ассистентов носят информационный характер и не являются 
                юридической консультацией. Для получения профессиональной консультации 
                обратитесь к специалистам.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
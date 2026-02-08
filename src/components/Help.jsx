import { useState } from 'react'
import { 
  HelpCircle, 
  MessageCircle, 
  BookOpen, 
  Mail, 
  Phone, 
  Video,
  ChevronDown,
  ChevronUp,
  Search,
  Truck,
  Users,
  BarChart3,
  Settings,
  Bell,
  Star,
  Calendar,
  Shield,
  Zap
} from 'lucide-react'

export default function Help() {
  const [searchQuery, setSearchQuery] = useState('')
  const [expandedFaq, setExpandedFaq] = useState(null)

  const faqs = [
    {
      id: 1,
      category: 'Общие вопросы',
      icon: <HelpCircle className="w-5 h-5" />,
      questions: [
        {
          q: 'Что такое AI Truck Assistant?',
          a: 'AI Truck Assistant - это интеллектуальная платформа для управления грузоперевозками с использованием искусственного интеллекта. Система помогает водителям и диспетчерам оптимизировать маршруты, находить подходящих водителей и управлять заказами.'
        },
        {
          q: 'Как начать работу с платформой?',
          a: 'После регистрации выберите свою роль (водитель, диспетчер или администратор). Заполните профиль, укажите необходимую информацию и начните использовать AI-ассистентов для решения ваших задач.'
        },
        {
          q: 'Какие роли существуют в системе?',
          a: 'В системе есть три роли: Водитель (trucker) - управляет своими маршрутами и заказами; Диспетчер (dispatcher) - подбирает водителей и управляет заказами; Администратор (admin) - полный доступ ко всем функциям системы.'
        }
      ]
    },
    {
      id: 2,
      category: 'AI-Ассистенты',
      icon: <MessageCircle className="w-5 h-5" />,
      questions: [
        {
          q: 'Как работают AI-ассистенты?',
          a: 'AI-ассистенты используют технологии машинного обучения для анализа ваших запросов и предоставления персонализированных рекомендаций. Вы можете общаться с ними на естественном языке, задавая вопросы о маршрутах, грузах и документах.'
        },
        {
          q: 'Какие типы ассистентов доступны?',
          a: 'Доступны ассистенты по маршрутам (помощь в планировании и оптимизации), по грузам (информация о типах грузов и требованиях), по документам (помощь в оформлении документации) и общий помощник.'
        },
        {
          q: 'Сохраняется ли история диалогов?',
          a: 'Да, все ваши диалоги с ассистентами сохраняются и доступны в разделе "История". Вы можете вернуться к любому предыдущему разговору и продолжить его.'
        }
      ]
    },
    {
      id: 3,
      category: 'Подбор водителей',
      icon: <Users className="w-5 h-5" />,
      questions: [
        {
          q: 'Как работает система подбора водителей?',
          a: 'Введите параметры маршрута (откуда, куда, дата, тип груза), и система автоматически найдет подходящих водителей на основе их рейтинга, доступности, опыта и местоположения.'
        },
        {
          q: 'Что такое рейтинг водителя?',
          a: 'Рейтинг водителя формируется на основе оценок по критериям: пунктуальность, профессионализм, коммуникация, состояние транспорта и качество работы. Средний рейтинг отображается в профиле водителя.'
        },
        {
          q: 'Как посмотреть профиль водителя?',
          a: 'В результатах подбора нажмите на карточку водителя. Откроется подробный профиль с рейтингом, опытом, отзывами, календарем доступности и контактными данными.'
        }
      ]
    },
    {
      id: 4,
      category: 'Календарь и доступность',
      icon: <Calendar className="w-5 h-5" />,
      questions: [
        {
          q: 'Как указать свою доступность?',
          a: 'Водители могут указать свою доступность в настройках профиля или календаре. Укажите даты, когда вы доступны для работы, и система будет учитывать это при подборе.'
        },
        {
          q: 'Могу ли я изменить доступность?',
          a: 'Да, вы можете в любой момент изменить или удалить записи о доступности в вашем календаре. Изменения применяются мгновенно.'
        }
      ]
    },
    {
      id: 5,
      category: 'Уведомления',
      icon: <Bell className="w-5 h-5" />,
      questions: [
        {
          q: 'Как включить push-уведомления?',
          a: 'При первом входе система запросит разрешение на отправку уведомлений. Нажмите "Разрешить" в браузере. Если вы отклонили запрос, включите уведомления в настройках браузера для сайта.'
        },
        {
          q: 'Какие уведомления я буду получать?',
          a: 'Вы будете получать уведомления о новых совпадениях водителей, сообщениях от ассистентов, оценках, системных обновлениях и важных событиях.'
        },
        {
          q: 'Можно ли отключить уведомления?',
          a: 'Да, вы можете управлять уведомлениями в настройках браузера или в разделе настроек платформы.'
        }
      ]
    },
    {
      id: 6,
      category: 'Аналитика',
      icon: <BarChart3 className="w-5 h-5" />,
      questions: [
        {
          q: 'Какая аналитика доступна?',
          a: 'Платформа предоставляет статистику по разговорам с AI-ассистентами, активности, популярным запросам, трендам использования и эффективности работы.'
        },
        {
          q: 'Кто может видеть аналитику?',
          a: 'Базовую аналитику видят все пользователи. Администраторы имеют доступ к расширенной аналитике всей системы.'
        }
      ]
    }
  ]

  const features = [
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: 'AI-Ассистенты',
      description: 'Умные помощники для решения любых задач в грузоперевозках',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: <Users className="w-6 h-6" />,
      title: 'Подбор водителей',
      description: 'Автоматический поиск подходящих водителей по параметрам',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: 'Система рейтингов',
      description: 'Оценка и отзывы о работе водителей',
      color: 'from-yellow-500 to-orange-500'
    },
    {
      icon: <Calendar className="w-6 h-6" />,
      title: 'Календарь доступности',
      description: 'Управление расписанием и доступностью',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: <Bell className="w-6 h-6" />,
      title: 'Push-уведомления',
      description: 'Мгновенные оповещения о важных событиях',
      color: 'from-red-500 to-pink-500'
    },
    {
      icon: <BarChart3 className="w-6 h-6" />,
      title: 'Аналитика',
      description: 'Подробная статистика и отчеты',
      color: 'from-indigo-500 to-purple-500'
    }
  ]

  const guides = [
    {
      title: 'Быстрый старт',
      description: 'Начните работу с платформой за 5 минут',
      icon: <Zap className="w-5 h-5" />,
      steps: [
        'Зарегистрируйтесь и выберите роль',
        'Заполните профиль и настройки',
        'Начните диалог с AI-ассистентом',
        'Используйте подбор водителей (для диспетчеров)'
      ]
    },
    {
      title: 'Для водителей',
      description: 'Руководство по использованию для водителей',
      icon: <Truck className="w-5 h-5" />,
      steps: [
        'Укажите свою доступность в календаре',
        'Общайтесь с AI для планирования маршрутов',
        'Просматривайте историю разговоров',
        'Следите за своим рейтингом'
      ]
    },
    {
      title: 'Для диспетчеров',
      description: 'Эффективное управление грузоперевозками',
      icon: <Users className="w-5 h-5" />,
      steps: [
        'Используйте подбор водителей для заказов',
        'Просматривайте профили и рейтинги',
        'Оценивайте работу водителей',
        'Анализируйте статистику'
      ]
    }
  ]

  const contactMethods = [
    {
      icon: <Mail className="w-6 h-6" />,
      title: 'Email',
      value: 'support@ai-truck.com',
      description: 'Ответим в течение 24 часов',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: <Phone className="w-6 h-6" />,
      title: 'Телефон',
      value: '+7 (800) 123-45-67',
      description: 'Горячая линия 24/7',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: <MessageCircle className="w-6 h-6" />,
      title: 'Онлайн-чат',
      value: 'Чат с поддержкой',
      description: 'Среднее время ответа: 5 минут',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: <Video className="w-6 h-6" />,
      title: 'Видео-звонок',
      value: 'Записаться на консультацию',
      description: 'Персональная помощь',
      color: 'from-orange-500 to-red-500'
    }
  ]

  const filteredFaqs = faqs.map(category => ({
    ...category,
    questions: category.questions.filter(
      q => q.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
           q.a.toLowerCase().includes(searchQuery.toLowerCase())
    )
  })).filter(category => category.questions.length > 0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Заголовок */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl mb-4">
            <HelpCircle className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-4xl font-bold text-white mb-4">Центр помощи</h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Найдите ответы на ваши вопросы и узнайте больше о возможностях платформы
          </p>
        </div>

        {/* Поиск */}
        <div className="max-w-2xl mx-auto mb-12">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              placeholder="Поиск по вопросам и ответам..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-gray-800/50 border border-gray-700/50 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>

        {/* Основные возможности */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
            <Shield className="w-6 h-6 mr-3 text-cyan-400" />
            Основные возможности
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-gray-800/50 backdrop-blur-xl rounded-xl border border-gray-700/50 p-6 hover:border-gray-600/50 transition-all duration-200"
              >
                <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${feature.color} bg-opacity-10 mb-4`}>
                  {feature.icon}
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Руководства */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
            <BookOpen className="w-6 h-6 mr-3 text-cyan-400" />
            Пошаговые руководства
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {guides.map((guide, index) => (
              <div
                key={index}
                className="bg-gray-800/50 backdrop-blur-xl rounded-xl border border-gray-700/50 p-6 hover:border-gray-600/50 transition-all duration-200"
              >
                <div className="flex items-center mb-4">
                  <div className="p-2 bg-blue-500/20 rounded-lg text-blue-400 mr-3">
                    {guide.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">{guide.title}</h3>
                    <p className="text-sm text-gray-400">{guide.description}</p>
                  </div>
                </div>
                <div className="space-y-3">
                  {guide.steps.map((step, stepIndex) => (
                    <div key={stepIndex} className="flex items-start">
                      <div className="flex-shrink-0 w-6 h-6 bg-blue-500/20 rounded-full flex items-center justify-center text-blue-400 text-xs font-bold mr-3">
                        {stepIndex + 1}
                      </div>
                      <p className="text-sm text-gray-300 pt-0.5">{step}</p>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
            <HelpCircle className="w-6 h-6 mr-3 text-cyan-400" />
            Часто задаваемые вопросы
          </h2>
          <div className="space-y-4">
            {filteredFaqs.length === 0 ? (
              <div className="bg-gray-800/30 backdrop-blur-xl rounded-xl border border-gray-700/50 p-12 text-center">
                <Search className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                <p className="text-gray-400 text-lg">Ничего не найдено по запросу "{searchQuery}"</p>
              </div>
            ) : (
              filteredFaqs.map((category) => (
                <div
                  key={category.id}
                  className="bg-gray-800/50 backdrop-blur-xl rounded-xl border border-gray-700/50 overflow-hidden"
                >
                  <div className="p-4 bg-gray-800/50 border-b border-gray-700/50 flex items-center">
                    <div className="text-cyan-400 mr-3">{category.icon}</div>
                    <h3 className="text-lg font-semibold text-white">{category.category}</h3>
                  </div>
                  <div className="divide-y divide-gray-700/30">
                    {category.questions.map((item, qIndex) => (
                      <div key={qIndex}>
                        <button
                          onClick={() => setExpandedFaq(expandedFaq === `${category.id}-${qIndex}` ? null : `${category.id}-${qIndex}`)}
                          className="w-full p-4 text-left hover:bg-gray-700/20 transition-colors flex items-center justify-between"
                        >
                          <span className="text-white font-medium pr-4">{item.q}</span>
                          {expandedFaq === `${category.id}-${qIndex}` ? (
                            <ChevronUp className="w-5 h-5 text-gray-400 flex-shrink-0" />
                          ) : (
                            <ChevronDown className="w-5 h-5 text-gray-400 flex-shrink-0" />
                          )}
                        </button>
                        {expandedFaq === `${category.id}-${qIndex}` && (
                          <div className="px-4 pb-4 text-gray-400 text-sm leading-relaxed">
                            {item.a}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Контакты поддержки */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center">
            <MessageCircle className="w-6 h-6 mr-3 text-cyan-400" />
            Свяжитесь с нами
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {contactMethods.map((method, index) => (
              <div
                key={index}
                className="bg-gray-800/50 backdrop-blur-xl rounded-xl border border-gray-700/50 p-6 hover:border-gray-600/50 transition-all duration-200 cursor-pointer group"
              >
                <div className={`inline-flex p-3 rounded-lg bg-gradient-to-br ${method.color} bg-opacity-10 mb-4 group-hover:scale-110 transition-transform`}>
                  {method.icon}
                </div>
                <h3 className="text-lg font-semibold text-white mb-1">{method.title}</h3>
                <p className="text-cyan-400 font-medium mb-2">{method.value}</p>
                <p className="text-gray-400 text-sm">{method.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Дополнительные ресурсы */}
        <div className="mt-16 bg-gradient-to-br from-blue-500/10 to-cyan-500/10 rounded-2xl border border-blue-500/20 p-8 text-center">
          <h3 className="text-2xl font-bold text-white mb-4">Не нашли ответ?</h3>
          <p className="text-gray-400 mb-6 max-w-2xl mx-auto">
            Наша команда поддержки всегда готова помочь вам. Свяжитесь с нами любым удобным способом,
            и мы оперативно ответим на ваши вопросы.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold transition-colors flex items-center">
              <MessageCircle className="w-5 h-5 mr-2" />
              Открыть чат
            </button>
            <button className="px-6 py-3 bg-gray-700 hover:bg-gray-600 text-white rounded-lg font-semibold transition-colors flex items-center">
              <Mail className="w-5 h-5 mr-2" />
              Написать email
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

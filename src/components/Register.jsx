import { useState, useEffect, useRef } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { register, fetchCsrfToken } from '../services/api'
import { 
  UserPlus, 
  Truck, 
  User, 
  Mail, 
  Lock, 
  Phone, 
  Building,
  BadgeCheck,
  Loader2,
  Eye,
  EyeOff,
  ShieldCheck
} from 'lucide-react'

export default function Register({ setUser }) {
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    first_name: '',
    last_name: '',
    role: 'trucker',
    company: '',
    phone: '',
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [passwordStrength, setPasswordStrength] = useState(0)
  const [formProgress, setFormProgress] = useState(0)
  const [particles, setParticles] = useState([])
  const navigate = useNavigate()
  const formRef = useRef(null)

  // Получаем CSRF токен при загрузке компонента
  useEffect(() => {
    fetchCsrfToken()
  }, [])

  // Анимированный фон с частицами
  useEffect(() => {
    const particlesArray = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 2 + 1,
      speedX: (Math.random() - 0.5) * 0.3,
      speedY: (Math.random() - 0.5) * 0.3,
      color: i % 3 === 0 ? 'blue' : i % 3 === 1 ? 'purple' : 'cyan'
    }))
    setParticles(particlesArray)

    const interval = setInterval(() => {
      setParticles(prev => prev.map(p => ({
        ...p,
        x: (p.x + p.speedX + 100) % 100,
        y: (p.y + p.speedY + 100) % 100,
      })))
    }, 50)

    return () => clearInterval(interval)
  }, [])

  // Расчет прогресса заполнения формы
  useEffect(() => {
    const requiredFields = ['username', 'email', 'password', 'first_name', 'last_name']
    const filledFields = requiredFields.filter(field => formData[field].trim().length > 0)
    const progress = (filledFields.length / requiredFields.length) * 100
    setFormProgress(progress)
  }, [formData])

  // Расчет силы пароля
  useEffect(() => {
    let strength = 0
    const password = formData.password
    
    if (password.length >= 8) strength += 25
    if (/[A-Z]/.test(password)) strength += 25
    if (/[0-9]/.test(password)) strength += 25
    if (/[^A-Za-z0-9]/.test(password)) strength += 25
    
    setPasswordStrength(strength)
  }, [formData.password])

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
    if (error) setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    // Валидация
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(formData.email)) {
      setError('Пожалуйста, введите корректный email адрес')
      return
    }
    
    if (formData.password.length < 6) {
      setError('Пароль должен содержать минимум 6 символов')
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await register(formData)
      setUser(response.data.user)
      
      // Эффект успешной регистрации
      formRef.current.classList.add('success-animation')
      setTimeout(() => {
        navigate('/dashboard')
      }, 1000)
      
    } catch (error) {
      const errorMessage = error.response?.data?.username?.[0] || 
                         error.response?.data?.email?.[0] || 
                         'Ошибка регистрации. Попробуйте позже.'
      setError(errorMessage)
      
      // Анимация ошибки
      formRef.current.classList.add('shake-animation')
      setTimeout(() => {
        formRef.current.classList.remove('shake-animation')
      }, 500)
    } finally {
      setLoading(false)
    }
  }

  const getPasswordStrengthColor = () => {
    if (passwordStrength < 50) return 'bg-red-500'
    if (passwordStrength < 75) return 'bg-yellow-500'
    return 'bg-green-500'
  }

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-gray-900 via-black to-gray-900 flex items-center justify-center p-4">
      {/* Анимированный фон */}
      <div className="absolute inset-0">
        {particles.map(p => (
          <div
            key={p.id}
            className="absolute rounded-full"
            style={{
              left: `${p.x}vw`,
              top: `${p.y}vh`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: p.color === 'blue' ? 'rgba(59, 130, 246, 0.3)' : 
                              p.color === 'purple' ? 'rgba(147, 51, 234, 0.3)' : 
                              'rgba(6, 182, 212, 0.3)',
              boxShadow: `0 0 ${p.size * 3}px ${p.size}px ${p.color === 'blue' ? 'rgba(59, 130, 246, 0.2)' : 
                         p.color === 'purple' ? 'rgba(147, 51, 234, 0.2)' : 
                         'rgba(6, 182, 212, 0.2)'}`
            }}
          />
        ))}
        
        {/* Градиентные фигуры */}
        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-gradient-to-br from-blue-900/20 via-transparent to-transparent rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-[700px] h-[700px] bg-gradient-to-tl from-purple-900/20 via-transparent to-transparent rounded-full blur-3xl"></div>
        
        {/* Геометрический паттерн */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.1)_1px,transparent_0)] bg-[size:40px_40px]"></div>
        </div>
      </div>

      <div className="relative z-10 w-full max-w-4xl">
        {/* Прогресс бар */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gray-400">Прогресс заполнения</h3>
            <span className="text-sm font-bold text-blue-400">{Math.round(formProgress)}%</span>
          </div>
          <div className="h-2 bg-gray-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-blue-600 to-purple-600 transition-all duration-500 ease-out rounded-full"
              style={{ width: `${formProgress}%` }}
            />
          </div>
        </div>

        <div className="relative group">
          {/* Неоновый контур */}
          <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 via-cyan-500 to-purple-600 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition duration-700 animate-pulse-slow"></div>
          
          <div className="relative bg-gray-900/90 backdrop-blur-xl rounded-2xl border border-gray-700/50 shadow-2xl overflow-hidden">
            {/* Шапка */}
            <div className="relative p-6 border-b border-gray-700/50">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-500 to-blue-600 rounded-xl blur-md opacity-60"></div>
                    <div className="relative p-3 bg-gray-900 rounded-xl border border-gray-700/50">
                      <Truck className="w-8 h-8 text-white" />
                    </div>
                  </div>
                  <div>
                    <h1 className="text-2xl font-bold text-white tracking-tight">
                      AI Truck Assistant
                    </h1>
                    <p className="text-sm text-gray-400">
                      Регистрация корпоративного аккаунта
                    </p>
                  </div>
                </div>
                <ShieldCheck className="w-7 h-7 text-cyan-400 animate-pulse" />
              </div>
            </div>

            <form ref={formRef} className="p-8" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Левая колонка */}
                <div className="space-y-6">
                  <div className="text-center lg:text-left">
                    <div className="inline-flex items-center justify-center p-3 mb-4 bg-gradient-to-br from-blue-900/20 to-cyan-900/20 rounded-2xl border border-gray-700/50">
                      <div className="p-3 bg-gradient-to-br from-cyan-600 to-blue-600 rounded-xl">
                        <UserPlus className="w-8 h-8 text-white" />
                      </div>
                    </div>
                    <h2 className="text-2xl font-bold text-white mb-3">
                      Создание аккаунта
                    </h2>
                    <p className="text-gray-400 text-sm leading-relaxed">
                      Заполните форму для создания корпоративного аккаунта. 
                      Все данные защищены и хранятся в соответствии с политикой безопасности.
                    </p>
                  </div>

                  {error && (
                    <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4 backdrop-blur-sm">
                      <div className="flex items-start">
                        <div className="flex-shrink-0 mt-0.5">
                          <div className="w-6 h-6 rounded-full bg-red-500/20 flex items-center justify-center">
                            <svg className="w-4 h-4 text-red-400" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                            </svg>
                          </div>
                        </div>
                        <div className="ml-3">
                          <p className="text-sm font-medium text-red-400">{error}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Информационная панель */}
                  <div className="bg-gray-800/30 rounded-xl p-4 border border-gray-700/50">
                    <h4 className="text-sm font-semibold text-white mb-2 flex items-center">
                      <BadgeCheck className="w-4 h-4 mr-2 text-green-400" />
                      Преимущества регистрации
                    </h4>
                    <ul className="text-xs text-gray-400 space-y-1">
                      <li className="flex items-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-2"></div>
                        Доступ к панели управления в реальном времени
                      </li>
                      <li className="flex items-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-2"></div>
                        Управление транспортными средствами
                      </li>
                      <li className="flex items-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-2"></div>
                        Расширенные аналитические отчеты
                      </li>
                    </ul>
                  </div>
                </div>

                {/* Правая колонка - Форма */}
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Имя */}
                    <div className="relative group">
                      <label htmlFor="first_name" className="block text-xs font-medium text-gray-400 mb-2 uppercase tracking-wider">
                        Имя
                      </label>
                      <div className="relative">
                        <input
                          id="first_name"
                          name="first_name"
                          type="text"
                          required
                          value={formData.first_name}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-3 bg-gray-800/50 border border-gray-700 text-white placeholder-gray-500 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/30 transition-all duration-300"
                          placeholder="Иван"
                        />
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
                      </div>
                    </div>

                    {/* Фамилия */}
                    <div className="relative group">
                      <label htmlFor="last_name" className="block text-xs font-medium text-gray-400 mb-2 uppercase tracking-wider">
                        Фамилия
                      </label>
                      <div className="relative">
                        <input
                          id="last_name"
                          name="last_name"
                          type="text"
                          required
                          value={formData.last_name}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-3 bg-gray-800/50 border border-gray-700 text-white placeholder-gray-500 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/30 transition-all duration-300"
                          placeholder="Иванов"
                        />
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
                      </div>
                    </div>
                  </div>

                  {/* Имя пользователя */}
                  <div className="relative group">
                    <label htmlFor="username" className="block text-xs font-medium text-gray-400 mb-2 uppercase tracking-wider">
                      Имя пользователя
                    </label>
                    <div className="relative">
                      <input
                        id="username"
                        name="username"
                        type="text"
                        required
                        value={formData.username}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 bg-gray-800/50 border border-gray-700 text-white placeholder-gray-500 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/30 transition-all duration-300"
                        placeholder="ivan_ivanov"
                      />
                      <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
                    </div>
                  </div>

                  {/* Email */}
                  <div className="relative group">
                    <label htmlFor="email" className="block text-xs font-medium text-gray-400 mb-2 uppercase tracking-wider">
                      Email адрес
                    </label>
                    <div className="relative">
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full pl-10 pr-4 py-3 bg-gray-800/50 border border-gray-700 text-white placeholder-gray-500 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/30 transition-all duration-300"
                        placeholder="ivan@truck-company.com"
                      />
                      <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
                    </div>
                  </div>

                  {/* Пароль с индикатором силы */}
                  <div className="relative group">
                    <div className="flex justify-between items-center mb-2">
                      <label htmlFor="password" className="block text-xs font-medium text-gray-400 uppercase tracking-wider">
                        Пароль
                      </label>
                      <div className="flex items-center space-x-2">
                        <div className="h-1.5 w-16 bg-gray-800 rounded-full overflow-hidden">
                          <div 
                            className={`h-full ${getPasswordStrengthColor()} transition-all duration-300`}
                            style={{ width: `${passwordStrength}%` }}
                          />
                        </div>
                        <span className="text-xs text-gray-500">
                          {passwordStrength < 50 ? 'Слабый' : passwordStrength < 75 ? 'Средний' : 'Сильный'}
                        </span>
                      </div>
                    </div>
                    <div className="relative">
                      <input
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        required
                        minLength={6}
                        value={formData.password}
                        onChange={handleChange}
                        className="w-full pl-10 pr-12 py-3 bg-gray-800/50 border border-gray-700 text-white placeholder-gray-500 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/30 transition-all duration-300"
                        placeholder="Минимум 6 символов"
                      />
                      <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
                      <button
                        type="button"
                        onClick={() => setShowPassword(!showPassword)}
                        className="absolute right-3 top-1/2 transform -translate-y-1/2 p-1.5 hover:bg-gray-700/50 rounded-lg transition-colors"
                      >
                        {showPassword ? (
                          <EyeOff className="w-5 h-5 text-gray-400" />
                        ) : (
                          <Eye className="w-5 h-5 text-gray-400" />
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Роль и дополнительные поля */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Роль */}
                    <div className="relative group md:col-span-2">
                      <label htmlFor="role" className="block text-xs font-medium text-gray-400 mb-2 uppercase tracking-wider">
                        Роль в системе
                      </label>
                      <div className="relative">
                        <select
                          id="role"
                          name="role"
                          value={formData.role}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-3 bg-gray-800/50 border border-gray-700 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/30 transition-all duration-300 appearance-none"
                        >
                          <option value="trucker">🚚 Водитель</option>
                          <option value="dispatcher">📊 Диспетчер</option>
                        </select>
                        <User className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
                      </div>
                      {/* Подсказка о доступных функциях */}
                      <div className="mt-2 p-3 bg-gray-800/30 rounded-lg border border-gray-700/30">
                        {formData.role === 'trucker' ? (
                          <p className="text-xs text-gray-400">
                            <span className="text-cyan-400 font-medium">Доступ водителя:</span> Юридический ассистент, Общий помощник
                          </p>
                        ) : (
                          <p className="text-xs text-gray-400">
                            <span className="text-emerald-400 font-medium">Доступ диспетчера:</span> Все ассистенты + Подбор водителей
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Компания */}
                    <div className="relative group">
                      <label htmlFor="company" className="block text-xs font-medium text-gray-400 mb-2 uppercase tracking-wider">
                        <span className="text-gray-500">(опционально)</span> Компания
                      </label>
                      <div className="relative">
                        <input
                          id="company"
                          name="company"
                          type="text"
                          value={formData.company}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-3 bg-gray-800/50 border border-gray-700 text-white placeholder-gray-500 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/30 transition-all duration-300"
                          placeholder="Транспортная компания"
                        />
                        <Building className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-500" />
                      </div>
                    </div>

                    {/* Телефон */}
                    <div className="relative group md:col-span-2">
                      <label htmlFor="phone" className="block text-xs font-medium text-gray-400 mb-2 uppercase tracking-wider">
                        <span className="text-gray-500">(опционально)</span> Контактный телефон
                      </label>
                      <div className="relative">
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          value={formData.phone}
                          onChange={handleChange}
                          className="w-full pl-10 pr-4 py-3 bg-gray-800/50 border border-gray-700 text-white placeholder-gray-500 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/30 transition-all duration-300"
                          placeholder="+7 (999) 999-99-99"
                        />
                        <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray500" />
                      </div>
                    </div>
                  </div>

                  {/* Кнопка регистрации */}
                  <div className="pt-4">
                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full relative group"
                    >
                      <div className="absolute -inset-1 bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 rounded-xl blur opacity-30 group-hover:opacity-50 transition duration-500"></div>
                      <div className="relative w-full py-4 px-4 bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 hover:from-cyan-700 hover:via-blue-700 hover:to-purple-700 text-white font-semibold rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 focus:ring-offset-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-[1.02]">
                        {loading ? (
                          <div className="flex items-center justify-center">
                            <Loader2 className="w-5 h-5 mr-3 animate-spin" />
                            <span>Создание аккаунта...</span>
                          </div>
                        ) : (
                          <div className="flex items-center justify-center">
                            <UserPlus className="w-5 h-5 mr-2" />
                            <span>Создать корпоративный аккаунт</span>
                          </div>
                        )}
                      </div>
                    </button>
                  </div>
                </div>
              </div>

              {/* Ссылка на вход */}
              <div className="mt-8 pt-6 border-t border-gray-700/50 text-center">
                <p className="text-gray-400 text-sm">
                  Уже зарегистрированы в системе?{' '}
                  <Link
                    to="/login"
                    className="inline-flex items-center text-cyan-400 hover:text-cyan-300 font-medium transition-colors group"
                  >
                    Войти в аккаунт
                    <svg className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </Link>
                </p>
              </div>
            </form>
          </div>
        </div>

        {/* Футер */}
        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500 tracking-wide">
            © 2024 AI Truck Assistant • Все права защищены
          </p>
        </div>
      </div>

      {/* CSS анимации */}
      <style jsx>{`
        @keyframes pulse-slow {
          0%, 100% { opacity: 0.3; }
          50% { opacity: 0.5; }
        }
        .animate-pulse-slow {
          animation: pulse-slow 3s ease-in-out infinite;
        }
        
        .shake-animation {
          animation: shake 0.5s ease-in-out;
        }
        
        .success-animation {
          animation: success 1s ease-out;
        }
        
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
          20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
        
        @keyframes success {
          0% { transform: scale(1); }
          50% { transform: scale(1.02); }
          100% { transform: scale(1); }
        }
        
        select {
          background-image: url("data:image/svg+xml,%3csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 20 20'%3e%3cpath stroke='%236b7280' stroke-linecap='round' stroke-linejoin='round' stroke-width='1.5' d='M6 8l4 4 4-4'/%3e%3c/svg%3e");
          background-position: right 0.75rem center;
          background-repeat: no-repeat;
          background-size: 1.5em 1.5em;
          padding-right: 2.5rem;
        }
      `}</style>
    </div>
  )
}
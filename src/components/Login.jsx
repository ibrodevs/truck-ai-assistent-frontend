import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { login, fetchCsrfToken } from '../services/api'
import { Truck, LogIn, Eye, EyeOff, Shield, Loader2 } from 'lucide-react'

export default function Login({ setUser }) {
  const [formData, setFormData] = useState({
    username: '',
    password: '',
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [particles, setParticles] = useState([])
  const navigate = useNavigate()

  // Получаем CSRF токен при загрузке компонента
  useEffect(() => {
    fetchCsrfToken()
  }, [])

  // Создание частиц для фона
  useEffect(() => {
    const particlesArray = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      speedX: (Math.random() - 0.5) * 0.5,
      speedY: (Math.random() - 0.5) * 0.5,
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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
    if (error) setError('')
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!formData.username.trim() || !formData.password.trim()) {
      setError('Пожалуйста, заполните все поля')
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await login(formData)
      setUser(response.data.user)
      // Анимация успешного входа перед навигацией
      setTimeout(() => {
        navigate('/dashboard')
      }, 800)
    } catch (error) {
      setError(error.response?.data?.non_field_errors?.[0] || 'Ошибка авторизации. Проверьте данные.')
      // Анимация ошибки
      const form = e.target
      form.classList.add('shake-animation')
      setTimeout(() => {
        form.classList.remove('shake-animation')
      }, 500)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen relative overflow-hidden bg-gradient-to-br from-gray-900 via-black to-gray-900 flex items-center justify-center p-4">
      {/* Анимированный фон с частицами */}
      <div className="absolute inset-0">
        {particles.map(p => (
          <div
            key={p.id}
            className="absolute w-px h-px bg-blue-500/30 rounded-full"
            style={{
              left: `${p.x}vw`,
              top: `${p.y}vh`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              boxShadow: `0 0 ${p.size * 2}px ${p.size}px rgba(59, 130, 246, 0.2)`
            }}
          />
        ))}
        
        {/* Градиентные круги */}
        <div className="absolute top-1/4 -left-1/4 w-[800px] h-[800px] bg-gradient-to-r from-blue-900/10 to-transparent rounded-full blur-3xl animate-pulse-slow"></div>
        <div className="absolute -bottom-1/4 -right-1/4 w-[800px] h-[800px] bg-gradient-to-l from-indigo-900/10 to-transparent rounded-full blur-3xl animate-pulse-slow delay-1000"></div>
        
        {/* Сетка */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-transparent">
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px]"></div>
        </div>
      </div>

      <div className="relative z-10 w-full max-w-md">
        {/* Карточка с неоновыми эффектами */}
        <div className="relative group">
          {/* Неоновое свечение вокруг карточки */}
          <div className="absolute -inset-0.5 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 rounded-2xl blur-xl opacity-30 group-hover:opacity-50 transition duration-500"></div>
          
          <div className="relative bg-gray-900/80 backdrop-blur-xl rounded-2xl border border-gray-700/50 shadow-2xl overflow-hidden">
            {/* Верхняя панель */}
            <div className="relative p-6 border-b border-gray-700/50">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="relative">
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-purple-600 rounded-xl blur-md opacity-60"></div>
                    <div className="relative p-2.5 bg-gray-900 rounded-xl border border-gray-700/50">
                      <Truck className="w-7 h-7 text-white" />
                    </div>
                  </div>
                  <div>
                    <h1 className="text-xl font-bold text-white tracking-tight">
                      AI Truck Assistant
                    </h1>
                    <p className="text-sm text-gray-400">
                      Enterprise Solution
                    </p>
                  </div>
                </div>
                <Shield className="w-6 h-6 text-blue-400" />
              </div>
            </div>

            {/* Контент */}
            <div className="p-8">
              <div className="text-center mb-8">
                <div className="inline-flex items-center justify-center p-3 mb-4 bg-gradient-to-br from-blue-900/30 to-purple-900/30 rounded-2xl border border-gray-700/50">
                  <div className="p-3 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl">
                    <LogIn className="w-8 h-8 text-white" />
                  </div>
                </div>
                <h2 className="text-2xl font-bold text-white mb-2">
                  Авторизация системы
                </h2>
                <p className="text-gray-400 text-sm">
                  Введите учетные данные для доступа к панели управления
                </p>
              </div>

              <form className="space-y-6" onSubmit={handleSubmit}>
                {error && (
                  <div className="relative overflow-hidden rounded-xl bg-red-500/10 border border-red-500/30 p-4">
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-red-500/5 to-transparent animate-shimmer"></div>
                    <div className="flex items-center relative">
                      <div className="flex-shrink-0">
                        <div className="w-8 h-8 rounded-full bg-red-500/20 flex items-center justify-center">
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

                <div className="space-y-5">
                  <div className="relative group">
                    <label 
                      htmlFor="username" 
                      className="block text-sm font-medium text-gray-300 mb-2 ml-1"
                    >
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
                        className="w-full px-4 py-3.5 bg-gray-800/50 border border-gray-700 text-white placeholder-gray-500 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/30 transition-all duration-300 group-hover:border-gray-600"
                        placeholder="admin@truck.ai"
                        autoComplete="username"
                      />
                      <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                        <svg className="w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  <div className="relative group">
                    <label 
                      htmlFor="password" 
                      className="block text-sm font-medium text-gray-300 mb-2 ml-1"
                    >
                      Пароль
                    </label>
                    <div className="relative">
                      <input
                        id="password"
                        name="password"
                        type={showPassword ? "text" : "password"}
                        required
                        value={formData.password}
                        onChange={handleChange}
                        className="w-full px-4 py-3.5 bg-gray-800/50 border border-gray-700 text-white placeholder-gray-500 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-blue-500/30 transition-all duration-300 group-hover:border-gray-600 pr-12"
                        placeholder="••••••••"
                        autoComplete="current-password"
                      />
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
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full relative group"
                  >
                    <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl blur opacity-30 group-hover:opacity-50 transition duration-500"></div>
                    <div className="relative w-full py-3.5 px-4 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 focus:ring-offset-gray-900 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-[1.02]">
                      {loading ? (
                        <div className="flex items-center justify-center">
                          <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                          Проверка данных...
                        </div>
                      ) : (
                        <div className="flex items-center justify-center">
                          <span>Войти в систему</span>
                          <svg className="w-5 h-5 ml-2 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                          </svg>
                        </div>
                      )}
                    </div>
                  </button>
                </div>
              </form>

              <div className="mt-8 pt-6 border-t border-gray-700/50">
                <div className="text-center">
                  <p className="text-gray-400 text-sm">
                    Нет корпоративного доступа?{' '}
                    <Link
                      to="/register"
                      className="inline-flex items-center text-blue-400 hover:text-blue-300 font-medium transition-colors group"
                    >
                      Запросить доступ
                      <svg className="w-4 h-4 ml-1 transform group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                      </svg>
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Футер */}
        <div className="mt-6 text-center">
          <p className="text-xs text-gray-500 tracking-wide">
            © 2024 AI Truck Assistant v2.0 • Enterprise Edition
          </p>
        </div>
      </div>

      {/* CSS анимации */}
      <style jsx>{`
        @keyframes shimmer {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-shimmer {
          animation: shimmer 2s infinite;
        }
        .shake-animation {
          animation: shake 0.5s ease-in-out;
        }
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          10%, 30%, 50%, 70%, 90% { transform: translateX(-5px); }
          20%, 40%, 60%, 80% { transform: translateX(5px); }
        }
        .animate-pulse-slow {
          animation: pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite;
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.1; }
          50% { opacity: 0.2; }
        }
      `}</style>
    </div>
  )
}
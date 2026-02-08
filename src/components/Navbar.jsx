import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { logout } from '../services/api'
import { useNotifications } from '../hooks/useNotifications'
import { 
  Menu, 
  X, 
  Truck, 
  Home, 
  History, 
  Users, 
  LogOut, 
  ChevronDown,
  Settings,
  Bell,
  BellRing,
  User,
  Shield,
  HelpCircle,
  BarChart3
} from 'lucide-react'

export default function Navbar({ user, setUser }) {
  const [isOpen, setIsOpen] = useState(false)
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  
  // Используем хук для управления уведомлениями
  const {
    notifications,
    unreadCount,
    permission,
    requestPermission,
    markAsRead
  } = useNotifications()

  // Получаем роль пользователя
  const userRole = user?.profile?.role || user?.role || 'trucker'

  // Фильтруем навигацию по роли
  const allNavigation = [
    { name: 'Главная', path: '/dashboard', icon: <Home className="w-4 h-4" />, roles: ['trucker', 'dispatcher', 'admin'] },
    { name: 'История', path: '/history', icon: <History className="w-4 h-4" />, roles: ['trucker', 'dispatcher', 'admin'] },
    { name: 'Подбор водителей', path: '/driver-matching', icon: <Users className="w-4 h-4" />, roles: ['dispatcher', 'admin'] },
    { name: 'Аналитика', path: '/analytics', icon: <BarChart3 className="w-4 h-4" />, roles: ['trucker', 'dispatcher', 'admin'] },
    { name: 'Настройки', path: '/settings', icon: <Settings className="w-4 h-4" />, roles: ['trucker', 'dispatcher', 'admin'] },
  ]

  const navigation = allNavigation.filter(item => item.roles.includes(userRole))

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    // Закрыть мобильное меню при изменении маршрута
    setIsOpen(false)
    setNotificationsOpen(false)
    setProfileOpen(false)
  }, [location])

  const handleLogout = async () => {
    try {
      await logout()
      setUser(null)
    } catch (error) {
      console.error('Logout error:', error)
      setUser(null)
    }
  }

  const handleNotificationClick = async (notification) => {
    if (!notification.is_read) {
      await markAsRead(notification.id)
    }
    if (notification.link) {
      window.location.href = notification.link
    }
    setNotificationsOpen(false)
  }

  return (
    <>
      {/* Баннер запроса разрешения на уведомления */}
      {permission === 'default' && (
        <div className="fixed top-16 left-0 right-0 z-40 bg-gradient-to-r from-blue-600 to-cyan-600 shadow-lg">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <BellRing className="w-5 h-5 text-white animate-pulse" />
                <p className="text-white text-sm font-medium">
                  Включите уведомления, чтобы получать важные обновления в реальном времени
                </p>
              </div>
              <div className="flex items-center space-x-2">
                <button
                  onClick={requestPermission}
                  className="px-4 py-2 bg-white text-blue-600 rounded-lg text-sm font-semibold hover:bg-gray-100 transition-colors"
                >
                  Включить
                </button>
                <button
                  onClick={() => {}}
                  className="px-3 py-2 text-white hover:bg-white/10 rounded-lg text-sm transition-colors"
                >
                  Позже
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
      
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled 
          ? 'bg-gray-900/95 backdrop-blur-xl border-b border-gray-700/50 shadow-2xl' 
          : 'bg-gradient-to-b from-gray-900 via-gray-900/95 to-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Логотип и бренд */}
            <div className="flex items-center">
              <Link to="/dashboard" className="flex items-center group">
                <div className="relative">
                  <div className="absolute inset-0 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-lg blur-md opacity-60 group-hover:opacity-80 transition-opacity"></div>
                  <div className="relative bg-gray-900 p-2 rounded-lg border border-gray-700/50 group-hover:border-cyan-500/50 transition-all duration-300 group-hover:scale-110">
                    <Truck className="w-6 h-6 text-white" />
                  </div>
                </div>
                <div className="ml-3">
                  <h1 className="text-xl font-bold text-white tracking-tight">
                    AI Truck Assistant
                  </h1>
                  <p className="text-xs text-gray-400 hidden sm:block">
                    Enterprise Edition
                  </p>
                </div>
              </Link>
            </div>

            {/* Десктопная навигация */}
            <div className="hidden md:flex md:items-center md:space-x-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    location.pathname === item.path
                      ? 'bg-gradient-to-r from-blue-500/20 to-cyan-500/20 text-white border border-blue-500/30'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span className="mr-2">{item.icon}</span>
                  {item.name}
                </Link>
              ))}
            </div>

            {/* Правая часть - пользователь и уведомления */}
            <div className="hidden md:flex md:items-center md:space-x-3">
              {/* Кнопка помощи */}
              <Link
                to="/help"
                className="p-2 text-gray-400 hover:text-cyan-400 hover:bg-cyan-500/10 rounded-lg transition-colors"
                title="Помощь"
              >
                <HelpCircle className="w-5 h-5" />
              </Link>

              {/* Уведомления */}
              <div className="relative">
                <button
                  onClick={() => {
                    setNotificationsOpen(!notificationsOpen)
                    setProfileOpen(false)
                  }}
                  className="p-2 text-gray-400 hover:text-cyan-400 hover:bg-cyan-500/10 rounded-lg transition-colors relative"
                >
                  <Bell className="w-5 h-5" />
                  {unreadCount > 0 && (
                    <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white text-xs rounded-full flex items-center justify-center animate-pulse">
                      {unreadCount}
                    </span>
                  )}
                </button>

                {/* Выпадающее меню уведомлений */}
                {notificationsOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => setNotificationsOpen(false)}
                    />
                    <div className="absolute right-0 mt-2 w-80 bg-gray-900/95 backdrop-blur-xl rounded-xl border border-gray-700/50 shadow-2xl z-50 overflow-hidden">
                      <div className="p-4 border-b border-gray-700/50">
                        <div className="flex items-center justify-between">
                          <h3 className="text-sm font-semibold text-white">Уведомления</h3>
                          {unreadCount > 0 && (
                            <span className="px-2 py-1 bg-blue-500/20 text-blue-400 text-xs rounded-full">
                              {unreadCount} новых
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="max-h-96 overflow-y-auto">
                        {notifications.length === 0 ? (
                          <div className="p-8 text-center">
                            <Bell className="w-12 h-12 text-gray-600 mx-auto mb-3" />
                            <p className="text-sm text-gray-400">Нет уведомлений</p>
                          </div>
                        ) : (
                          notifications.map((notification) => (
                            <div
                              key={notification.id}
                              onClick={() => handleNotificationClick(notification)}
                              className={`p-4 border-b border-gray-800/50 hover:bg-white/5 transition-colors cursor-pointer ${
                                !notification.is_read ? 'bg-blue-500/5' : ''
                              }`}
                            >
                              <div className="flex items-start">
                                <div className={`flex-shrink-0 mt-0.5 w-2 h-2 rounded-full ${
                                  !notification.is_read ? 'bg-blue-400 animate-pulse' : 'bg-gray-600'
                                }`} />
                                <div className="ml-3 flex-1">
                                  <p className="text-sm font-medium text-white">{notification.title}</p>
                                  <p className="text-xs text-gray-400 mt-1">{notification.message}</p>
                                  <p className="text-xs text-gray-500 mt-1">
                                    {new Date(notification.created_at).toLocaleString('ru-RU')}
                                  </p>
                                </div>
                              </div>
                            </div>
                          ))
                        )}
                      </div>
                      <div className="p-3 border-t border-gray-700/50">
                        <Link
                          to="/notifications"
                          className="text-sm text-cyan-400 hover:text-cyan-300 text-center block"
                          onClick={() => setNotificationsOpen(false)}
                        >
                          Показать все уведомления
                        </Link>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* Профиль пользователя */}
              <div className="relative">
                <button
                  onClick={() => {
                    setProfileOpen(!profileOpen)
                    setNotificationsOpen(false)
                  }}
                  className="flex items-center space-x-3 p-2 rounded-lg hover:bg-white/5 transition-colors group"
                >
                  <div className="relative">
                    <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                      <User className="w-4 h-4 text-white" />
                    </div>
                    <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-emerald-500 rounded-full border-2 border-gray-900"></div>
                  </div>
                  <div className="text-left">
                    <div className="text-sm font-medium text-white">
                      {user.user.first_name || user.user.username}
                    </div>
                    <div className="text-xs text-gray-400 flex items-center">
                      <span className="px-2 py-0.5 bg-blue-500/20 text-blue-400 rounded-full border border-blue-500/30">
                        {user.role_display}
                      </span>
                    </div>
                  </div>
                  <ChevronDown className={`w-4 h-4 text-gray-400 transform transition-transform duration-200 ${
                    profileOpen ? 'rotate-180' : ''
                  }`} />
                </button>

                {/* Выпадающее меню профиля */}
                {profileOpen && (
                  <>
                    <div
                      className="fixed inset-0 z-40"
                      onClick={() => setProfileOpen(false)}
                    />
                    <div className="absolute right-0 mt-2 w-64 bg-gray-900/95 backdrop-blur-xl rounded-xl border border-gray-700/50 shadow-2xl z-50 overflow-hidden">
                      <div className="p-4 border-b border-gray-700/50">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                            <User className="w-5 h-5 text-white" />
                          </div>
                          <div>
                            <div className="font-medium text-white">
                              {user.user.first_name || user.user.username}
                            </div>
                            <div className="text-xs text-gray-400">{user.user.email}</div>
                          </div>
                        </div>
                      </div>
                      <div className="py-2">
                        <Link
                          to="/profile"
                          className="flex items-center px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                          onClick={() => setProfileOpen(false)}
                        >
                          <User className="w-4 h-4 mr-3" />
                          Мой профиль
                        </Link>
                        <Link
                          to="/settings"
                          className="flex items-center px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                          onClick={() => setProfileOpen(false)}
                        >
                          <Settings className="w-4 h-4 mr-3" />
                          Настройки
                        </Link>
                        <Link
                          to="/help"
                          className="flex items-center px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
                          onClick={() => setProfileOpen(false)}
                        >
                          <Shield className="w-4 h-4 mr-3" />
                          Помощь и поддержка
                        </Link>
                      </div>
                      <div className="border-t border-gray-700/50 p-2">
                        <button
                          onClick={handleLogout}
                          className="flex items-center justify-center w-full px-4 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors border border-red-500/20"
                        >
                          <LogOut className="w-4 h-4 mr-2" />
                          Выйти из системы
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>

            {/* Мобильная кнопка меню */}
            <div className="flex md:hidden">
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="p-2 rounded-lg text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Мобильное меню */}
        {isOpen && (
          <div className="md:hidden bg-gray-900/95 backdrop-blur-xl border-t border-gray-700/50">
            <div className="px-4 pt-2 pb-3 space-y-1">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`flex items-center px-3 py-3 rounded-lg text-base font-medium transition-all ${
                    location.pathname === item.path
                      ? 'bg-gradient-to-r from-blue-500/20 to-cyan-500/20 text-white border border-blue-500/30'
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span className="mr-3">{item.icon}</span>
                  {item.name}
                </Link>
              ))}
              
              {/* Профиль в мобильном меню */}
              <div className="px-3 py-3 border-t border-gray-700/50">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                    <User className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <div className="font-medium text-white">
                      {user.user.first_name || user.user.username}
                    </div>
                    <div className="text-xs text-gray-400">{user.role_display}</div>
                  </div>
                </div>
              </div>

              {/* Уведомления в мобильном меню */}
              <Link
                to="/notifications"
                className="flex items-center justify-between px-3 py-3 rounded-lg text-gray-300 hover:text-white hover:bg-white/5 transition-colors"
              >
                <div className="flex items-center">
                  <Bell className="w-5 h-5 mr-3" />
                  <span>Уведомления</span>
                </div>
                {unreadNotifications > 0 && (
                  <span className="px-2 py-1 bg-red-500 text-white text-xs rounded-full">
                    {unreadNotifications}
                  </span>
                )}
              </Link>

              {/* Выход в мобильном меню */}
              <button
                onClick={handleLogout}
                className="w-full flex items-center justify-center px-3 py-3 mt-2 text-red-400 hover:text-red-300 hover:bg-red-500/10 rounded-lg transition-colors border border-red-500/20"
              >
                <LogOut className="w-5 h-5 mr-2" />
                Выйти из системы
              </button>
            </div>
          </div>
        )}
      </nav>

      {/* Отступ для фиксированной навигации */}
      <div className="h-16"></div>

      {/* Индикатор загрузки при скролле */}
      <div className={`fixed top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-blue-500 via-cyan-500 to-purple-500 z-40 transition-opacity duration-300 ${
        scrolled ? 'opacity-100' : 'opacity-0'
      }`} />
    </>
  )
}
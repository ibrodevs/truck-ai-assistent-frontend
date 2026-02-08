import { useState, useEffect } from 'react'
import { 
  User, 
  Bell, 
  Shield, 
  Palette, 
  Lock,
  Eye,
  EyeOff,
  Save,
  Camera,
  Truck,
  Award,
  MapPin,
  Briefcase,
  CheckCircle,
  AlertCircle
} from 'lucide-react'
import { updateProfile } from '../services/api'

export default function Settings({ user, setUser }) {
  const [activeTab, setActiveTab] = useState('profile')
  const [loading, setLoading] = useState(false)
  const [message, setMessage] = useState({ type: '', text: '' })
  const [notifications, setNotifications] = useState({
    email: true,
    push: true,
    sms: false,
    updates: true
  })
  
  const [profile, setProfile] = useState({
    phone: user?.phone || '',
    company: user?.company || '',
    // Поля для водителей
    bio: user?.bio || '',
    experience_years: user?.experience_years || 0,
    driver_license: user?.driver_license || '',
    license_categories: user?.license_categories || '',
    skills: user?.skills || '',
    preferred_routes: user?.preferred_routes || '',
    available: user?.available !== undefined ? user.available : true
  })

  const [showPassword, setShowPassword] = useState(false)
  const [passwords, setPasswords] = useState({
    current: '',
    new: '',
    confirm: ''
  })

  const userRole = user?.role || 'trucker'
  const isDriver = userRole === 'trucker'

  const tabs = [
    { id: 'profile', name: 'Профиль', icon: <User className="w-4 h-4" /> },
    { id: 'notifications', name: 'Уведомления', icon: <Bell className="w-4 h-4" /> },
    { id: 'security', name: 'Безопасность', icon: <Shield className="w-4 h-4" /> },
    { id: 'appearance', name: 'Внешний вид', icon: <Palette className="w-4 h-4" /> },
  ]

  const handleSaveProfile = async () => {
    setLoading(true)
    setMessage({ type: '', text: '' })

    try {
      const response = await updateProfile(profile)
      setMessage({ type: 'success', text: 'Профиль успешно обновлен!' })
      
      // Обновляем данные пользователя
      if (setUser && response.data.profile) {
        setUser(response.data.profile)
      }
      
      // Скрываем сообщение через 3 секунды
      setTimeout(() => setMessage({ type: '', text: '' }), 3000)
    } catch (error) {
      console.error('Error updating profile:', error)
      setMessage({ 
        type: 'error', 
        text: error.response?.data?.message || 'Ошибка при обновлении профиля' 
      })
    } finally {
      setLoading(false)
    }
  }

  const handleSavePassword = () => {
    if (passwords.new !== passwords.confirm) {
      setMessage({ type: 'error', text: 'Пароли не совпадают' })
      return
    }
    console.log('Changing password')
    // TODO: Implement API call
  }

  return (
    <div className="min-h-screen p-4 md:p-8 bg-gradient-to-br from-gray-900 via-black to-gray-900">
      <div className="max-w-6xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 via-cyan-300 to-purple-400 bg-clip-text text-transparent mb-2">
            Настройки
          </h1>
          <p className="text-gray-400">
            Управление аккаунтом и предпочтениями
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Tabs */}
          <div className="lg:col-span-1">
            <nav className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-2 border border-gray-700/50 space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg font-medium text-sm transition-all ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg'
                      : 'text-gray-400 hover:text-white hover:bg-white/10'
                  }`}
                >
                  {tab.icon}
                  <span>{tab.name}</span>
                </button>
              ))}
            </nav>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            <div className="bg-gray-900/50 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50">
              {/* Profile Tab */}
              {activeTab === 'profile' && (
                <div className="space-y-6">
                  {/* Message */}
                  {message.text && (
                    <div className={`p-4 rounded-xl flex items-center space-x-3 ${
                      message.type === 'success' 
                        ? 'bg-green-500/10 border border-green-500/30 text-green-400' 
                        : 'bg-red-500/10 border border-red-500/30 text-red-400'
                    }`}>
                      {message.type === 'success' ? (
                        <CheckCircle className="w-5 h-5" />
                      ) : (
                        <AlertCircle className="w-5 h-5" />
                      )}
                      <span>{message.text}</span>
                    </div>
                  )}

                  <div className="flex items-center space-x-4 pb-6 border-b border-gray-700">
                    <div className="relative">
                      <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-600 to-blue-600 flex items-center justify-center text-2xl font-bold text-white">
                        {user?.user?.first_name?.[0]?.toUpperCase() || user?.user?.username?.[0]?.toUpperCase()}
                      </div>
                      <button className="absolute bottom-0 right-0 p-1.5 bg-blue-600 rounded-full hover:bg-blue-700 transition-colors">
                        <Camera className="w-4 h-4 text-white" />
                      </button>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">
                        {user?.user?.first_name} {user?.user?.last_name}
                      </h3>
                      <p className="text-gray-400">{user?.role_display}</p>
                    </div>
                  </div>

                  <div className="space-y-6">
                    {/* Основная информация */}
                    <div>
                      <h4 className="text-lg font-semibold text-white mb-4">Основная информация</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Телефон
                          </label>
                          <input
                            type="tel"
                            value={profile.phone}
                            onChange={(e) => setProfile({...profile, phone: e.target.value})}
                            className="w-full px-4 py-3 bg-black/40 border border-gray-700 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600"
                            placeholder="+7 900 123-45-67"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-medium text-gray-300 mb-2">
                            Компания
                          </label>
                          <input
                            type="text"
                            value={profile.company}
                            onChange={(e) => setProfile({...profile, company: e.target.value})}
                            className="w-full px-4 py-3 bg-black/40 border border-gray-700 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600"
                            placeholder="ООО Транспорт"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Информация для водителей */}
                    {isDriver && (
                      <>
                        <div className="border-t border-gray-700 pt-6">
                          <div className="flex items-center space-x-3 mb-4">
                            <Truck className="w-5 h-5 text-cyan-400" />
                            <h4 className="text-lg font-semibold text-white">Профессиональная информация</h4>
                          </div>
                          
                          <div className="space-y-4">
                            <div>
                              <label className="block text-sm font-medium text-gray-300 mb-2">
                                О себе
                              </label>
                              <textarea
                                value={profile.bio}
                                onChange={(e) => setProfile({...profile, bio: e.target.value})}
                                rows={4}
                                className="w-full px-4 py-3 bg-black/40 border border-gray-700 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600 resize-none"
                                placeholder="Расскажите о себе, вашем опыте и преимуществах..."
                              />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center">
                                  <Award className="w-4 h-4 mr-2 text-yellow-400" />
                                  Опыт работы (лет)
                                </label>
                                <input
                                  type="number"
                                  min="0"
                                  value={profile.experience_years}
                                  onChange={(e) => setProfile({...profile, experience_years: parseInt(e.target.value) || 0})}
                                  className="w-full px-4 py-3 bg-black/40 border border-gray-700 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600"
                                  placeholder="5"
                                />
                              </div>

                              <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                  Водительское удостоверение
                                </label>
                                <input
                                  type="text"
                                  value={profile.driver_license}
                                  onChange={(e) => setProfile({...profile, driver_license: e.target.value})}
                                  className="w-full px-4 py-3 bg-black/40 border border-gray-700 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600"
                                  placeholder="1234 567890"
                                />
                              </div>

                              <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2">
                                  Категории прав
                                </label>
                                <input
                                  type="text"
                                  value={profile.license_categories}
                                  onChange={(e) => setProfile({...profile, license_categories: e.target.value})}
                                  className="w-full px-4 py-3 bg-black/40 border border-gray-700 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600"
                                  placeholder="B, C, CE"
                                />
                              </div>

                              <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center">
                                  <MapPin className="w-4 h-4 mr-2 text-green-400" />
                                  Предпочитаемые маршруты
                                </label>
                                <input
                                  type="text"
                                  value={profile.preferred_routes}
                                  onChange={(e) => setProfile({...profile, preferred_routes: e.target.value})}
                                  className="w-full px-4 py-3 bg-black/40 border border-gray-700 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600"
                                  placeholder="Москва-Берлин, Москва-Варшава"
                                />
                              </div>
                            </div>

                            <div>
                              <label className="block text-sm font-medium text-gray-300 mb-2 flex items-center">
                                <Briefcase className="w-4 h-4 mr-2 text-blue-400" />
                                Навыки и умения
                              </label>
                              <textarea
                                value={profile.skills}
                                onChange={(e) => setProfile({...profile, skills: e.target.value})}
                                rows={3}
                                className="w-full px-4 py-3 bg-black/40 border border-gray-700 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600 resize-none"
                                placeholder="Рефрижераторы, ADR, международные перевозки, знание английского..."
                              />
                            </div>

                            <div className="flex items-center justify-between p-4 bg-black/40 rounded-xl border border-gray-700">
                              <div>
                                <p className="text-white font-medium">Доступен для работы</p>
                                <p className="text-sm text-gray-400">Показывать мой профиль диспетчерам при подборе</p>
                              </div>
                              <button
                                onClick={() => setProfile({...profile, available: !profile.available})}
                                className={`relative w-12 h-6 rounded-full transition-colors ${
                                  profile.available ? 'bg-green-600' : 'bg-gray-600'
                                }`}
                              >
                                <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-transform ${
                                  profile.available ? 'translate-x-6' : 'translate-x-0.5'
                                }`} />
                              </button>
                            </div>
                          </div>
                        </div>
                      </>
                    )}
                  </div>

                  <button
                    onClick={handleSaveProfile}
                    disabled={loading}
                    className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <Save className="w-4 h-4" />
                    <span>{loading ? 'Сохранение...' : 'Сохранить изменения'}</span>
                  </button>
                </div>
              )}

              {/* Notifications Tab */}
              {activeTab === 'notifications' && (
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-white mb-4">Управление уведомлениями</h3>
                  
                  <div className="space-y-4">
                    {Object.entries({
                      email: 'Email уведомления',
                      push: 'Push-уведомления',
                      sms: 'SMS уведомления',
                      updates: 'Обновления и новости'
                    }).map(([key, label]) => (
                      <div key={key} className="flex items-center justify-between p-4 bg-black/40 rounded-xl border border-gray-700">
                        <div>
                          <p className="text-white font-medium">{label}</p>
                          <p className="text-sm text-gray-400">Получать {label.toLowerCase()}</p>
                        </div>
                        <button
                          onClick={() => setNotifications({...notifications, [key]: !notifications[key]})}
                          className={`relative w-12 h-6 rounded-full transition-colors ${
                            notifications[key] ? 'bg-green-600' : 'bg-gray-600'
                          }`}
                        >
                          <div className={`absolute top-0.5 w-5 h-5 rounded-full bg-white transition-transform ${
                            notifications[key] ? 'translate-x-6' : 'translate-x-0.5'
                          }`} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Security Tab */}
              {activeTab === 'security' && (
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-white mb-4">Безопасность аккаунта</h3>
                  
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Текущий пароль
                      </label>
                      <div className="relative">
                        <input
                          type={showPassword ? 'text' : 'password'}
                          value={passwords.current}
                          onChange={(e) => setPasswords({...passwords, current: e.target.value})}
                          className="w-full px-4 py-3 bg-black/40 border border-gray-700 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white"
                        >
                          {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                        </button>
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Новый пароль
                      </label>
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={passwords.new}
                        onChange={(e) => setPasswords({...passwords, new: e.target.value})}
                        className="w-full px-4 py-3 bg-black/40 border border-gray-700 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-300 mb-2">
                        Подтвердите пароль
                      </label>
                      <input
                        type={showPassword ? 'text' : 'password'}
                        value={passwords.confirm}
                        onChange={(e) => setPasswords({...passwords, confirm: e.target.value})}
                        className="w-full px-4 py-3 bg-black/40 border border-gray-700 text-white rounded-xl focus:outline-none focus:ring-2 focus:ring-purple-600"
                      />
                    </div>
                  </div>

                  <button
                    onClick={handleSavePassword}
                    className="flex items-center space-x-2 px-6 py-3 bg-linear-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-semibold rounded-xl transition-all"
                  >
                    <Lock className="w-4 h-4" />
                    <span>Изменить пароль</span>
                  </button>
                </div>
              )}

              {/* Appearance Tab */}
              {activeTab === 'appearance' && (
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-white mb-4">Настройки внешнего вида</h3>
                  
                  <div className="p-6 bg-black/40 rounded-xl border border-gray-700 text-center">
                    <Palette className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="text-gray-300 mb-2">Темная тема включена</p>
                    <p className="text-sm text-gray-500">Дополнительные темы будут доступны в будущих обновлениях</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

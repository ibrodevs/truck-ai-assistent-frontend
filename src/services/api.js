import axios from 'axios'

const API_BASE_URL = 'https://truck-ai-assistent-backend.onrender.com/api'

// Создаем экземпляр axios
const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 30000, // 30 seconds timeout
})

// Добавляем CSRF токен к запросам
api.interceptors.request.use(async (config) => {
  // Для POST, PUT, PATCH, DELETE запросов получаем CSRF токен
  if (['post', 'put', 'patch', 'delete'].includes(config.method.toLowerCase())) {
    let csrfToken = getCookie('csrftoken')
    
    // Если токена нет, получаем его
    if (!csrfToken) {
      try {
        await axios.get(`${API_BASE_URL}/auth/csrf/`, { withCredentials: true })
        csrfToken = getCookie('csrftoken')
      } catch (error) {
        console.error('Failed to fetch CSRF token:', error)
      }
    }
    
    if (csrfToken) {
      config.headers['X-CSRFToken'] = csrfToken
    }
  }
  return config
}, (error) => {
  console.error('Request interceptor error:', error)
  return Promise.reject(error)
})

// Обработка ответов и ошибок
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // Сервер ответил с ошибкой
      console.error('API Error:', error.response.status, error.response.data)
      
      // Если 401 - перенаправляем на логин
      if (error.response.status === 401) {
        window.location.href = '/login'
      }
    } else if (error.request) {
      // Запрос был отправлен, но ответа не получено
      console.error('Network Error:', error.request)
    } else {
      // Ошибка при настройке запроса
      console.error('Request Error:', error.message)
    }
    return Promise.reject(error)
  }
)

// Функция для получения куки
function getCookie(name) {
  let cookieValue = null
  if (document.cookie && document.cookie !== '') {
    const cookies = document.cookie.split(';')
    for (let i = 0; i < cookies.length; i++) {
      const cookie = cookies[i].trim()
      if (cookie.substring(0, name.length + 1) === (name + '=')) {
        cookieValue = decodeURIComponent(cookie.substring(name.length + 1))
        break
      }
    }
  }
  return cookieValue
}

// Функция для получения CSRF токена
export const fetchCsrfToken = async () => {
  try {
    await axios.get(`${API_BASE_URL}/auth/csrf/`, { withCredentials: true })
    return getCookie('csrftoken')
  } catch (error) {
    console.error('Error fetching CSRF token:', error)
    return null
  }
}
 
// Auth API
export const login = (credentials) => api.post('/auth/login/', credentials)
export const register = (userData) => api.post('/auth/register/', userData)
export const logout = () => api.post('/auth/logout/')
export const checkAuth = () => api.get('/auth/check-auth/')
export const getProfile = () => api.get('/auth/profile/')
export const updateProfile = (data) => api.put('/auth/profile/update/', data)

// AI Assistants API
export const getAssistantTypes = () => api.get('/ai/assistant-types/')
export const sendMessage = (data) => api.post('/ai/send-message/', data)
export const getConversations = () => api.get('/ai/conversations/')
export const getConversation = (conversationId) => api.get(`/ai/conversations/${conversationId}/`)

// Driver Matching API
export const submitDriverMatching = (data) => api.post('/ai/driver-matching/', data)
export const getDriverMatchingHistory = () => api.get('/ai/driver-matching/history/')

export default api
// Driver Availability Calendar API
export const getAvailability = () => api.get('/auth/availability/')
export const createAvailability = (data) => api.post('/auth/availability/create/', data)
export const updateAvailability = (id, data) => api.put(`/auth/availability/${id}/update/`, data)
export const deleteAvailability = (id) => api.delete(`/auth/availability/${id}/delete/`)

// Notifications API
export const getNotifications = (params) => api.get('/notifications/', { params })
export const getUnreadCount = () => api.get('/notifications/unread-count/')
export const markNotificationRead = (id) => api.post(`/notifications/${id}/mark-read/`)
export const markAllNotificationsRead = () => api.post('/notifications/mark-all-read/')
export const deleteNotification = (id) => api.delete(`/notifications/${id}/delete/`)
export const createNotification = (data) => api.post('/notifications/create/', data)

// Driver Ratings API
export const getDriversList = () => api.get('/auth/drivers/')
export const getDriverProfile = (id) => api.get(`/auth/drivers/${id}/`)
export const getDriverRating = (driverId) => api.get(`/auth/ratings/driver/${driverId}/average/`)
export const getDriverRatings = (driverId) => api.get(`/auth/ratings/driver/${driverId}/`)
export const createDriverRating = (data) => api.post('/auth/ratings/create/', data)
export const updateDriverRating = (id, data) => api.put(`/auth/ratings/${id}/update/`, data)
export const deleteDriverRating = (id) => api.delete(`/auth/ratings/${id}/delete/`)

// Analytics API
export const getAnalyticsOverview = () => api.get('/ai/analytics/overview/')
export const getAnalyticsActivity = (days = 7) => api.get('/ai/analytics/activity/', { params: { days } })
export const getAnalyticsAdmin = () => api.get('/ai/analytics/admin/')

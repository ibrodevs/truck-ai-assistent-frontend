import axios from 'axios'

const API_BASE_URL = 'http://localhost:8000/api'

// Создаем экземпляр axios
const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
})

// Получаем CSRF токен
const getCSRFToken = async () => {
  try {
    const response = await axios.get('http://localhost:8000/api/auth/csrf/', {
      withCredentials: true
    })
    return response.data.csrfToken
  } catch (error) {
    console.warn('CSRF token not available')
    return null
  }
}

// Добавляем CSRF токен к запросам
api.interceptors.request.use(async (config) => {
  const csrfToken = getCookie('csrftoken')
  if (csrfToken) {
    config.headers['X-CSRFToken'] = csrfToken
  }
  return config
})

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
 
// Auth API
export const login = (credentials) => api.post('/auth/login/', credentials)
export const register = (userData) => api.post('/auth/register/', userData)
export const logout = () => api.post('/auth/logout/')
export const checkAuth = () => api.get('/auth/check-auth/')
export const getProfile = () => api.get('/auth/profile/')

// AI Assistants API
export const getAssistantTypes = () => api.get('/ai/assistant-types/')
export const sendMessage = (data) => api.post('/ai/send-message/', data)
export const getConversations = () => api.get('/ai/conversations/')
export const getConversation = (conversationId) => api.get(`/ai/conversations/${conversationId}/`)

// Driver Matching API
export const submitDriverMatching = (data) => api.post('/ai/driver-matching/', data)
export const getDriverMatchingHistory = () => api.get('/ai/driver-matching/history/')

export default api
import { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { sendMessage, getConversation } from '../services/api'

export default function Chat({ user }) {
  const { assistantType, conversationId } = useParams()
  const navigate = useNavigate()
  const [messages, setMessages] = useState([])
  const [newMessage, setNewMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [conversation, setConversation] = useState(null)
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  useEffect(() => {
    if (conversationId) {
      loadConversation()
    } else {
      setMessages([])
      setConversation(null)
    }
  }, [conversationId])

  const loadConversation = async () => {
    try {
      const response = await getConversation(conversationId)
      setConversation(response.data)
      setMessages(response.data.messages || [])
    } catch (error) {
      console.error('Error loading conversation:', error)
      navigate(`/chat/${assistantType}`)
    }
  }

  const getAssistantTitle = (type) => {
    switch (type) {
      case 'legal': return 'Юридический ассистент'
      case 'driver_matching': return 'Подбор водителей'
      case 'general_helper': return 'Общий помощник'
      default: return 'ИИ-ассистент'
    }
  }

  const getAssistantIcon = (type) => {
    switch (type) {
      case 'legal': return '⚖️'
      case 'driver_matching': return '👥'
      case 'general_helper': return '🤖'
      default: return '🤖'
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!newMessage.trim() || loading) return

    const messageText = newMessage.trim()
    setNewMessage('')
    setLoading(true)

    try {
      const response = await sendMessage({
        message: messageText,
        assistant_type: assistantType,
        conversation_id: conversationId
      })

      // Добавляем сообщения в интерфейс
      setMessages(prev => [
        ...prev,
        response.data.user_message,
        response.data.ai_response
      ])

      // Если это новый разговор, переходим на страницу с ID
      if (!conversationId) {
        navigate(`/chat/${assistantType}/${response.data.conversation_id}`)
      }

    } catch (error) {
      console.error('Error sending message:', error)
      alert('Ошибка отправки сообщения')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <button
              onClick={() => navigate('/dashboard')}
              className="mr-4 text-gray-400 hover:text-gray-600"
            >
              ← Назад
            </button>
            <div className="text-2xl mr-3">
              {getAssistantIcon(assistantType)}
            </div>
            <div>
              <h1 className="text-xl font-semibold text-gray-900">
                {getAssistantTitle(assistantType)}
              </h1>
              {conversation && (
                <p className="text-sm text-gray-500">
                  {conversation.title || 'Диалог'}
                </p>
              )}
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
              Онлайн
            </span>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
        {messages.length === 0 && !loading && (
          <div className="text-center text-gray-500 mt-8">
            <div className="text-4xl mb-4">
              {getAssistantIcon(assistantType)}
            </div>
            <p className="text-lg font-medium">
              Привет! Я ваш {getAssistantTitle(assistantType).toLowerCase()}
            </p>
            <p className="text-sm mt-2">
              Задайте мне любой вопрос, и я постараюсь помочь
            </p>
          </div>
        )}

        {messages.map((message, index) => (
          <div
            key={message.id || index}
            className={`flex ${message.is_user_message ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                message.is_user_message
                  ? 'bg-primary-500 text-white'
                  : 'bg-white text-gray-900 shadow-sm'
              }`}
            >
              <p className="whitespace-pre-wrap">{message.content}</p>
              <p className={`text-xs mt-1 ${
                message.is_user_message ? 'text-primary-100' : 'text-gray-500'
              }`}>
                {new Date(message.created_at).toLocaleTimeString('ru-RU', {
                  hour: '2-digit',
                  minute: '2-digit'
                })}
              </p>
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex justify-start">
            <div className="bg-white text-gray-900 shadow-sm max-w-xs lg:max-w-md px-4 py-2 rounded-lg">
              <div className="flex items-center space-x-2">
                <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary-500"></div>
                <span>Печатаю ответ...</span>
              </div>
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <div className="bg-white border-t px-6 py-4">
        <form onSubmit={handleSubmit}>
          <div className="flex items-center space-x-3">
            <input
              type="text"
              value={newMessage}
              onChange={(e) => setNewMessage(e.target.value)}
              placeholder="Напишите сообщение..."
              disabled={loading}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent disabled:opacity-50"
            />
            <button
              type="submit"
              disabled={loading || !newMessage.trim()}
              className="px-6 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 disabled:opacity-50"
            >
              Отправить
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
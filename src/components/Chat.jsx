import { useState, useEffect, useRef } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { sendMessage, getConversation } from '../services/api'
import { 
  Send, 
  ArrowLeft, 
  Clock, 
  User, 
  Bot, 
  Copy, 
  ThumbsUp, 
  ThumbsDown,
  Volume2,
  VolumeX,
  FileText,
  Link,
  Maximize2,
  Minimize2,
  Sparkles,
  CheckCircle2,
  Loader2
} from 'lucide-react'

export default function Chat({ user }) {
  const { assistantType, conversationId } = useParams()
  const navigate = useNavigate()
  const [messages, setMessages] = useState([])
  const [newMessage, setNewMessage] = useState('')
  const [loading, setLoading] = useState(false)
  const [conversation, setConversation] = useState(null)
  const [autoScroll, setAutoScroll] = useState(true)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [isFullscreen, setIsFullscreen] = useState(false)
  const [typingStatus, setTypingStatus] = useState(false)
  const [copiedMessageId, setCopiedMessageId] = useState(null)
  const messagesEndRef = useRef(null)
  const messagesContainerRef = useRef(null)
  const textareaRef = useRef(null)

  const assistants = {
    legal: {
      title: 'Юридический ассистент',
      icon: '⚖️',
      gradient: 'from-blue-500 via-cyan-500 to-blue-600',
      description: 'Правовые вопросы, документация, нормативные акты',
      prompt: 'Вы — специализированный ИИ-ассистент для юридических вопросов в сфере грузоперевозок. Отвечайте точно и профессионально.',
      color: 'blue'
    },
    driver_matching: {
      title: 'Подбор водителей',
      icon: '👥',
      gradient: 'from-emerald-500 via-green-500 to-emerald-600',
      description: 'Подбор персонала, требования, критерии отбора',
      prompt: 'Вы — ИИ-ассистент для подбора водителей. Помогайте с требованиями, критериями отбора и поиском кандидатов.',
      color: 'emerald'
    },
    general_helper: {
      title: 'Общий помощник',
      icon: '🤖',
      gradient: 'from-purple-500 via-pink-500 to-purple-600',
      description: 'Общие вопросы, планирование, аналитика',
      prompt: 'Вы — универсальный ИИ-ассистент для логистики и грузоперевозок. Помогайте с различными задачами.',
      color: 'purple'
    }
  }

  const assistant = assistants[assistantType] || assistants.general_helper

  useEffect(() => {
    if (conversationId) {
      loadConversation()
    } else {
      setMessages([])
      setConversation(null)
    }
  }, [conversationId])

  useEffect(() => {
    scrollToBottom()
  }, [messages, autoScroll])

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto'
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 120)}px`
    }
  }, [newMessage])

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

  const scrollToBottom = () => {
    if (autoScroll && messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!newMessage.trim() || loading) return

    const messageText = newMessage.trim()
    const userMessage = {
      id: Date.now().toString(),
      content: messageText,
      is_user_message: true,
      created_at: new Date().toISOString(),
      user: user.user
    }

    setMessages(prev => [...prev, userMessage])
    setNewMessage('')
    setLoading(true)
    setTypingStatus(true)

    try {
      const response = await sendMessage({
        message: messageText,
        assistant_type: assistantType,
        conversation_id: conversationId
      })

      const aiMessage = {
        ...response.data.ai_response,
        id: response.data.ai_response.id || Date.now().toString(),
        created_at: new Date(response.data.ai_response.created_at).toISOString()
      }

      setMessages(prev => [...prev, aiMessage])

      // Генерация заголовка для нового диалога
      if (!conversationId && messages.length === 0) {
        setTimeout(async () => {
          try {
            const titleResponse = await generateTitle(messageText)
            setConversation(prev => ({
              ...prev,
              title: titleResponse.data.title
            }))
          } catch (error) {
            console.error('Error generating title:', error)
          }
        }, 1000)
      }

      // Звуковое уведомление
      if (soundEnabled) {
        playNotificationSound()
      }

      if (!conversationId) {
        navigate(`/chat/${assistantType}/${response.data.conversation_id}`, { replace: true })
      }

    } catch (error) {
      console.error('Error sending message:', error)
      setMessages(prev => [...prev, {
        id: `error-${Date.now()}`,
        content: 'Извините, произошла ошибка. Пожалуйста, попробуйте еще раз.',
        is_user_message: false,
        created_at: new Date().toISOString()
      }])
    } finally {
      setLoading(false)
      setTypingStatus(false)
    }
  }

  const playNotificationSound = () => {
    const audio = new Audio('/notification.mp3')
    audio.volume = 0.3
    audio.play().catch(() => {})
  }

  const copyMessage = async (content, messageId) => {
    try {
      await navigator.clipboard.writeText(content)
      setCopiedMessageId(messageId)
      setTimeout(() => setCopiedMessageId(null), 2000)
    } catch (err) {
      console.error('Failed to copy:', err)
    }
  }

  const formatTime = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleTimeString('ru-RU', {
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const formatDate = (dateString) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('ru-RU', {
      day: 'numeric',
      month: 'long',
      year: 'numeric'
    })
  }

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSubmit(e)
    }
  }

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen()
      setIsFullscreen(true)
    } else {
      document.exitFullscreen()
      setIsFullscreen(false)
    }
  }

  return (
    <div className={`flex flex-col h-screen bg-gradient-to-br from-gray-900 via-black to-gray-900 transition-all duration-300 ${
      isFullscreen ? 'p-0' : 'p-4'
    }`}>
      {/* Header */}
      <div className={`glass-effect border-b border-gray-700/50 shadow-2xl transition-all duration-300 ${
        isFullscreen ? 'rounded-none' : 'rounded-2xl'
      }`}>
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center space-x-4">
            <button
              onClick={() => navigate('/dashboard')}
              className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
              title="Назад"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>

            <div className="relative">
              <div className={`absolute inset-0 bg-gradient-to-br ${assistant.gradient} rounded-xl blur-md opacity-50`}></div>
              <div className="relative w-12 h-12 bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl border border-gray-700/50 flex items-center justify-center text-2xl">
                {assistant.icon}
              </div>
            </div>

            <div>
              <h1 className="text-xl font-bold text-white flex items-center">
                {assistant.title}
                <Sparkles className="w-4 h-4 ml-2 text-cyan-400" />
              </h1>
              <div className="flex items-center space-x-3">
                <p className="text-sm text-gray-400">
                  {conversation?.title || assistant.description}
                </p>
                {conversation && (
                  <div className="flex items-center text-xs text-gray-500">
                    <Clock className="w-3 h-3 mr-1" />
                    {formatDate(conversation.created_at)}
                  </div>
                )}
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-2">
            {/* Индикатор состояния */}
            <div className="flex items-center px-3 py-1.5 bg-gradient-to-r from-emerald-500/20 to-green-500/20 rounded-full border border-emerald-500/30">
              <div className="w-2 h-2 bg-emerald-400 rounded-full mr-2 animate-pulse"></div>
              <span className="text-xs font-medium text-emerald-300">Онлайн</span>
            </div>

            {/* Кнопки управления */}
            <button
              onClick={() => setSoundEnabled(!soundEnabled)}
              className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
              title={soundEnabled ? 'Отключить звук' : 'Включить звук'}
            >
              {soundEnabled ? <Volume2 className="w-5 h-5" /> : <VolumeX className="w-5 h-5" />}
            </button>

            <button
              onClick={toggleFullscreen}
              className="p-2 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
              title={isFullscreen ? 'Выйти из полноэкранного режима' : 'Полноэкранный режим'}
            >
              {isFullscreen ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Messages Container */}
      <div 
        ref={messagesContainerRef}
        className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-transparent"
        onScroll={() => {
          if (!messagesContainerRef.current) return
          const { scrollTop, scrollHeight, clientHeight } = messagesContainerRef.current
          const isAtBottom = scrollHeight - scrollTop - clientHeight < 100
          setAutoScroll(isAtBottom)
        }}
      >
        <div className="max-w-4xl mx-auto px-4 py-8">
          {/* Welcome message for empty chat */}
          {messages.length === 0 && !loading && (
            <div className="text-center space-y-6 my-16">
              <div className="relative inline-block">
                <div className={`absolute inset-0 bg-gradient-to-br ${assistant.gradient} rounded-2xl blur-xl opacity-30`}></div>
                <div className="relative bg-gradient-to-br from-gray-900 to-gray-800 rounded-2xl p-8 border border-gray-700/50 backdrop-blur-sm">
                  <div className={`text-6xl mb-4 bg-gradient-to-br ${assistant.gradient} bg-clip-text text-transparent`}>
                    {assistant.icon}
                  </div>
                  <h2 className="text-3xl font-bold text-white mb-3">
                    Привет! Я ваш {assistant.title.toLowerCase()}
                  </h2>
                  <p className="text-gray-400 max-w-md mx-auto mb-6">
                    {assistant.description}. Задайте мне любой вопрос, и я постараюсь помочь
                  </p>
                  <div className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-gray-800 to-gray-900 rounded-full border border-gray-700/50">
                    <Sparkles className="w-4 h-4 mr-2 text-cyan-400" />
                    <span className="text-sm text-gray-300">Готов к работе</span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Messages */}
          {messages.map((message, index) => {
            const isUser = message.is_user_message
            const showDate = index === 0 || 
              new Date(message.created_at).toDateString() !== 
              new Date(messages[index - 1].created_at).toDateString()

            return (
              <div key={message.id} className="space-y-2">
                {showDate && (
                  <div className="flex justify-center my-6">
                    <div className="px-4 py-2 bg-gray-800/50 backdrop-blur-sm rounded-full border border-gray-700/50">
                      <span className="text-sm text-gray-400">
                        {formatDate(message.created_at)}
                      </span>
                    </div>
                  </div>
                )}

                <div className={`flex ${isUser ? 'justify-end' : 'justify-start'} mb-6`}>
                  <div className={`max-w-xs lg:max-w-2xl ${isUser ? 'ml-auto' : ''}`}>
                    <div className={`flex items-start space-x-3 ${isUser ? 'flex-row-reverse space-x-reverse' : ''}`}>
                      {/* Avatar */}
                      <div className={`flex-shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${
                        isUser 
                          ? 'bg-gradient-to-br from-purple-600 to-blue-600' 
                          : 'bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700/50'
                      }`}>
                        {isUser ? (
                          <User className="w-4 h-4 text-white" />
                        ) : (
                          <Bot className="w-4 h-4 text-white" />
                        )}
                      </div>

                      {/* Message Bubble */}
                      <div className={`relative group ${isUser ? 'ml-2' : 'mr-2'}`}>
                        {/* Message content */}
                        <div className={`relative rounded-2xl px-4 py-3 ${
                          isUser
                            ? 'bg-gradient-to-br from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-600/30'
                            : 'bg-gray-800/50 backdrop-blur-sm text-white border border-gray-700/50'
                        }`}>
                          <div className="whitespace-pre-wrap leading-relaxed">
                            {message.content}
                          </div>
                          
                          {/* Message actions */}
                          <div className={`absolute ${isUser ? '-left-12' : '-right-12'} top-1/2 transform -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-center space-x-1`}>
                            <button
                              onClick={() => copyMessage(message.content, message.id)}
                              className="p-1.5 hover:bg-white/10 rounded-lg transition-colors"
                              title="Копировать"
                            >
                              {copiedMessageId === message.id ? (
                                <CheckCircle2 className="w-4 h-4 text-green-400" />
                              ) : (
                                <Copy className="w-4 h-4 text-gray-400" />
                              )}
                            </button>
                            {!isUser && (
                              <>
                                <button className="p-1.5 hover:bg-white/10 rounded-lg transition-colors" title="Полезно">
                                  <ThumbsUp className="w-4 h-4 text-gray-400" />
                                </button>
                                <button className="p-1.5 hover:bg-white/10 rounded-lg transition-colors" title="Не полезно">
                                  <ThumbsDown className="w-4 h-4 text-gray-400" />
                                </button>
                              </>
                            )}
                          </div>
                        </div>

                        {/* Message time */}
                        <div className={`text-xs mt-1.5 ${isUser ? 'text-right text-gray-400' : 'text-gray-500'}`}>
                          {formatTime(message.created_at)}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}

          {/* Typing indicator */}
          {typingStatus && (
            <div className="flex justify-start mb-6">
              <div className="max-w-xs lg:max-w-2xl">
                <div className="flex items-start space-x-3">
                  <div className="flex-shrink-0 w-8 h-8 rounded-full bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700/50 flex items-center justify-center">
                    <Bot className="w-4 h-4 text-white" />
                  </div>
                  <div className="bg-gray-800/50 backdrop-blur-sm rounded-2xl px-4 py-3 border border-gray-700/50">
                    <div className="flex items-center space-x-2">
                      <div className="flex space-x-1">
                        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{animationDelay: '0ms'}}></div>
                        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{animationDelay: '150ms'}}></div>
                        <div className="w-2 h-2 bg-cyan-400 rounded-full animate-bounce" style={{animationDelay: '300ms'}}></div>
                      </div>
                      <span className="text-sm text-gray-300">Ассистент печатает...</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Auto-scroll indicator */}
          {!autoScroll && messages.length > 5 && (
            <button
              onClick={() => {
                setAutoScroll(true)
                scrollToBottom()
              }}
              className="fixed bottom-28 right-8 p-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-full shadow-lg hover:shadow-xl transition-all duration-300 animate-bounce"
              title="Прокрутить вниз"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </button>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Message Input */}
      <div className={`glass-effect border-t border-gray-700/50 shadow-2xl transition-all duration-300 ${
        isFullscreen ? 'rounded-none' : 'rounded-2xl'
      }`}>
        <div className="max-w-4xl mx-auto px-4 py-4">
          <form onSubmit={handleSubmit}>
            <div className="flex items-end space-x-3">
              {/* Attachments */}
              <div className="flex space-x-2">
                <button
                  type="button"
                  className="p-2.5 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                  title="Прикрепить файл"
                >
                  <FileText className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  className="p-2.5 text-gray-400 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                  title="Вставить ссылку"
                >
                  <Link className="w-5 h-5" />
                </button>
              </div>

              {/* Textarea */}
              <div className="flex-1 relative">
                <textarea
                  ref={textareaRef}
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Напишите сообщение..."
                  disabled={loading}
                  rows={1}
                  className="w-full px-4 py-3 bg-gray-800/50 backdrop-blur-sm border border-gray-700/50 text-white placeholder-gray-500 rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/30 disabled:opacity-50 transition-all resize-none scrollbar-thin scrollbar-thumb-gray-700"
                  style={{ minHeight: '48px', maxHeight: '120px' }}
                />
                <div className="absolute bottom-2 right-2 text-xs text-gray-500">
                  Enter для отправки, Shift+Enter для новой строки
                </div>
              </div>

              {/* Send Button */}
              <button
                type="submit"
                disabled={loading || !newMessage.trim()}
                className="relative group"
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-600 to-blue-600 rounded-xl blur opacity-30 group-hover:opacity-50 transition duration-500"></div>
                <div className="relative px-6 py-3 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-semibold rounded-xl focus:outline-none focus:ring-2 focus:ring-cyan-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 transform hover:scale-105">
                  {loading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Send className="w-5 h-5 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                  )}
                </div>
              </button>
            </div>
          </form>

          {/* Quick Suggestions */}
          {messages.length === 0 && (
            <div className="mt-4">
              <div className="text-xs text-gray-500 mb-2">Попробуйте спросить:</div>
              <div className="flex flex-wrap gap-2">
                {[
                  "Расскажи о требованиях к документам",
                  "Помоги подобрать водителя",
                  "Какие нужны разрешения?",
                  "Планирование маршрута"
                ].map((suggestion, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => setNewMessage(suggestion)}
                    className="px-3 py-1.5 bg-gray-800/30 hover:bg-gray-700/50 text-gray-300 text-sm rounded-lg border border-gray-700/50 transition-colors"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
import { useState, useEffect, useCallback } from 'react'
import { getNotifications, getUnreadCount, markNotificationRead } from '../services/api'

export const useNotifications = () => {
  const [notifications, setNotifications] = useState([])
  const [unreadCount, setUnreadCount] = useState(0)
  const [permission, setPermission] = useState('default')

  // Запрос разрешения на уведомления
  const requestPermission = useCallback(async () => {
    if (!('Notification' in window)) {
      console.log('This browser does not support notifications')
      return false
    }

    const result = await Notification.requestPermission()
    setPermission(result)
    return result === 'granted'
  }, [])

  // Показать браузерное уведомление
  const showBrowserNotification = useCallback((title, options = {}) => {
    if (permission === 'granted') {
      const notification = new Notification(title, {
        icon: '/favicon.ico',
        badge: '/favicon.ico',
        tag: 'truck-assistant',
        renotify: true,
        ...options
      })

      notification.onclick = () => {
        window.focus()
        if (options.onClick) {
          options.onClick()
        }
        notification.close()
      }

      return notification
    }
    return null
  }, [permission])

  // Загрузка уведомлений
  const fetchNotifications = useCallback(async () => {
    try {
      const response = await getNotifications({ limit: 10 })
      const newNotifications = response.data

      // Проверяем новые непрочитанные уведомления
      const oldUnreadIds = new Set(
        notifications.filter(n => !n.is_read).map(n => n.id)
      )
      
      const newUnread = newNotifications.filter(
        n => !n.is_read && !oldUnreadIds.has(n.id)
      )

      // Показываем браузерное уведомление для новых
      if (newUnread.length > 0 && permission === 'granted') {
        newUnread.forEach(notification => {
          showBrowserNotification(notification.title, {
            body: notification.message,
            data: { id: notification.id, link: notification.link }
          })
        })
      }

      setNotifications(newNotifications)
    } catch (error) {
      console.error('Error fetching notifications:', error)
    }
  }, [notifications, permission, showBrowserNotification])

  // Загрузка счетчика непрочитанных
  const fetchUnreadCount = useCallback(async () => {
    try {
      const response = await getUnreadCount()
      setUnreadCount(response.data.unread_count)
    } catch (error) {
      console.error('Error fetching unread count:', error)
    }
  }, [])

  // Отметить уведомление как прочитанное
  const markAsRead = useCallback(async (notificationId) => {
    try {
      await markNotificationRead(notificationId)
      setNotifications(prev =>
        prev.map(n => n.id === notificationId ? { ...n, is_read: true } : n)
      )
      setUnreadCount(prev => Math.max(0, prev - 1))
    } catch (error) {
      console.error('Error marking notification as read:', error)
    }
  }, [])

  // Инициализация
  useEffect(() => {
    // Проверяем поддержку уведомлений
    if ('Notification' in window) {
      setPermission(Notification.permission)
    }

    // Загружаем начальные данные
    fetchNotifications()
    fetchUnreadCount()

    // Обновляем каждые 30 секунд
    const interval = setInterval(() => {
      fetchNotifications()
      fetchUnreadCount()
    }, 30000)

    return () => clearInterval(interval)
  }, [])

  return {
    notifications,
    unreadCount,
    permission,
    requestPermission,
    showBrowserNotification,
    fetchNotifications,
    fetchUnreadCount,
    markAsRead
  }
}

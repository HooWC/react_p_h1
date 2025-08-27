import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removeNotification } from '../../store/slices/uiSlice'
import './Notification.css'

const Notification = () => {
  const dispatch = useDispatch()
  const { notifications } = useSelector(state => state.ui)

  const handleRemove = (id) => {
    dispatch(removeNotification(id))
  }

  useEffect(() => {
    // Auto remove notifications after 5 seconds
    const timers = notifications.map(notification => {
      if (notification.autoRemove !== false) {
        return setTimeout(() => {
          dispatch(removeNotification(notification.id))
        }, notification.duration || 5000)
      }
      return null
    }).filter(Boolean)

    return () => {
      timers.forEach(timer => clearTimeout(timer))
    }
  }, [notifications, dispatch])

  if (notifications.length === 0) return null

  return (
    <div className="notification-container">
      {notifications.map(notification => (
        <NotificationItem
          key={notification.id}
          notification={notification}
          onRemove={handleRemove}
        />
      ))}
    </div>
  )
}

const NotificationItem = ({ notification, onRemove }) => {
  const getIcon = (type) => {
    switch (type) {
      case 'success':
        return '✅'
      case 'error':
        return '❌'
      case 'warning':
        return '⚠️'
      case 'info':
      default:
        return 'ℹ️'
    }
  }

  return (
    <div className={`notification notification--${notification.type}`}>
      <div className="notification__icon">
        {getIcon(notification.type)}
      </div>
      <div className="notification__content">
        {notification.title && (
          <h4 className="notification__title">{notification.title}</h4>
        )}
        <p className="notification__message">{notification.message}</p>
      </div>
      <button
        className="notification__close"
        onClick={() => onRemove(notification.id)}
        aria-label="关闭通知"
      >
        ✕
      </button>
    </div>
  )
}

export default Notification

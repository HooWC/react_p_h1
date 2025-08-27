import { useSelector } from 'react-redux'
import { Navigate, useLocation } from 'react-router-dom'
import LoadingSpinner from '../components/UI/LoadingSpinner'

const ProtectedRoute = ({ children, requireAdmin = false }) => {
  const { isAuthenticated, user, isLoading } = useSelector(state => state.auth)
  const location = useLocation()

  // 如果正在加载用户信息，显示加载状态
  if (isLoading) {
    return <LoadingSpinner overlay text="正在验证用户信息..." />
  }

  // 如果未登录，重定向到登录页面
  if (!isAuthenticated) {
    return (
      <Navigate 
        to="/login" 
        state={{ from: location }} 
        replace 
      />
    )
  }

  // 如果需要管理员权限但用户不是管理员
  if (requireAdmin && user?.role !== 'admin') {
    return (
      <Navigate 
        to="/" 
        replace 
      />
    )
  }

  return children
}

export default ProtectedRoute

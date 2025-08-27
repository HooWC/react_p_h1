import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import Notification from '../UI/Notification'
import Modal from '../UI/Modal'
import LoadingSpinner from '../UI/LoadingSpinner'
import { fetchUserProfile } from '../../store/slices/authSlice'
import './Layout.css'

const Layout = () => {
  const dispatch = useDispatch()
  const { theme, loading } = useSelector(state => state.ui)
  const { token } = useSelector(state => state.auth)

  useEffect(() => {
    // 设置主题
    document.documentElement.setAttribute('data-theme', theme)
  }, [theme])

  useEffect(() => {
    // 如果有token，自动获取用户信息
    if (token) {
      dispatch(fetchUserProfile())
    }
  }, [token, dispatch])

  return (
    <div className={`layout ${theme}`}>
      {loading && <LoadingSpinner overlay />}
      
      <Header />
      
      <main className="layout__main">
        <Outlet />
      </main>
      
      <Footer />
      
      {/* Global Components */}
      <Notification />
      <Modal />
    </div>
  )
}

export default Layout

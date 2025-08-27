import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import { loginUser, clearError } from '../../store/slices/authSlice'
import { addNotification } from '../../store/slices/uiSlice'
import LoadingSpinner from '../../components/UI/LoadingSpinner'
import './Login.css'

const Login = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const location = useLocation()
  
  const { isLoading, error, isAuthenticated } = useSelector(state => state.auth)
  
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  })
  
  const [formErrors, setFormErrors] = useState({})
  const [showPassword, setShowPassword] = useState(false)

  // 获取重定向路径
  const from = location.state?.from?.pathname || '/'

  useEffect(() => {
    // 如果已经登录，重定向到目标页面
    if (isAuthenticated) {
      navigate(from, { replace: true })
    }
  }, [isAuthenticated, navigate, from])

  useEffect(() => {
    // 清除错误信息当组件卸载时
    return () => {
      dispatch(clearError())
    }
  }, [dispatch])

  const validateForm = () => {
    const errors = {}
    
    if (!formData.email) {
      errors.email = '请输入邮箱地址'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = '请输入有效的邮箱地址'
    }
    
    if (!formData.password) {
      errors.password = '请输入密码'
    } else if (formData.password.length < 6) {
      errors.password = '密码至少6位字符'
    }
    
    setFormErrors(errors)
    return Object.keys(errors).length === 0
  }

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
    
    // 清除对应字段的错误
    if (formErrors[name]) {
      setFormErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    try {
      await dispatch(loginUser({
        email: formData.email,
        password: formData.password
      })).unwrap()
      
      dispatch(addNotification({
        type: 'success',
        title: '登录成功',
        message: '欢迎回来！'
      }))
      
      navigate(from, { replace: true })
    } catch (error) {
      // 错误已经在slice中处理
    }
  }

  const handleDemoLogin = () => {
    setFormData({
      email: 'admin@example.com',
      password: 'password',
      rememberMe: false
    })
  }

  return (
    <div className="login-page">
      <div className="login-container">
        <div className="login-card">
          {/* Left Side - Form */}
          <div className="login-form-section">
            <div className="login-header">
              <h1 className="login-title">欢迎回来</h1>
              <p className="login-subtitle">
                登录您的账户以继续购物
              </p>
            </div>

            <form onSubmit={handleSubmit} className="login-form">
              {error && (
                <div className="error-message">
                  <span className="error-icon">⚠️</span>
                  {error}
                </div>
              )}

              <div className="form-group">
                <label htmlFor="email" className="form-label">
                  邮箱地址
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className={`form-control ${formErrors.email ? 'error' : ''}`}
                  placeholder="请输入您的邮箱地址"
                  autoComplete="email"
                />
                {formErrors.email && (
                  <span className="field-error">{formErrors.email}</span>
                )}
              </div>

              <div className="form-group">
                <label htmlFor="password" className="form-label">
                  密码
                </label>
                <div className="password-input-container">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    className={`form-control ${formErrors.password ? 'error' : ''}`}
                    placeholder="请输入您的密码"
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? '🙈' : '👁️'}
                  </button>
                </div>
                {formErrors.password && (
                  <span className="field-error">{formErrors.password}</span>
                )}
              </div>

              <div className="form-options">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleChange}
                  />
                  <span className="checkbox-custom"></span>
                  记住我
                </label>
                <Link to="/forgot-password" className="forgot-link">
                  忘记密码？
                </Link>
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-lg btn-block"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <LoadingSpinner size="small" />
                    <span>登录中...</span>
                  </>
                ) : (
                  '登录'
                )}
              </button>

              <div className="demo-login">
                <button
                  type="button"
                  className="btn btn-outline btn-block"
                  onClick={handleDemoLogin}
                >
                  使用演示账户登录
                </button>
                <small className="demo-hint">
                  邮箱: admin@example.com，密码: password
                </small>
              </div>

              <div className="login-divider">
                <span>或</span>
              </div>

              <div className="social-login">
                <button type="button" className="social-btn social-btn--wechat">
                  <span className="social-icon">💬</span>
                  微信登录
                </button>
                <button type="button" className="social-btn social-btn--qq">
                  <span className="social-icon">🐧</span>
                  QQ登录
                </button>
              </div>
            </form>

            <div className="login-footer">
              <p>
                还没有账户？
                <Link to="/register" className="register-link">
                  立即注册
                </Link>
              </p>
            </div>
          </div>

          {/* Right Side - Image/Info */}
          <div className="login-info-section">
            <div className="info-content">
              <h2 className="info-title">现代化购物体验</h2>
              <p className="info-description">
                加入我们，享受便捷的购物体验、优质的客户服务和丰富的产品选择。
              </p>
              <div className="info-features">
                <div className="feature-item">
                  <span className="feature-icon">🛍️</span>
                  <span>精选优质商品</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">🚚</span>
                  <span>快速免费配送</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">🔒</span>
                  <span>安全支付保障</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">⭐</span>
                  <span>7x24小时客服</span>
                </div>
              </div>
            </div>
            <div className="info-image">
              <img 
                src="https://picsum.photos/400/300?random=login" 
                alt="Shopping" 
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Login

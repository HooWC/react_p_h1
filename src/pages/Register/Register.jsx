import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { registerUser, clearError } from '../../store/slices/authSlice'
import { addNotification } from '../../store/slices/uiSlice'
import LoadingSpinner from '../../components/UI/LoadingSpinner'
import './Register.css'

const Register = () => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  
  const { isLoading, error, isAuthenticated } = useSelector(state => state.auth)
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    agreeToTerms: false
  })
  
  const [formErrors, setFormErrors] = useState({})
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  useEffect(() => {
    // 如果已经登录，重定向到首页
    if (isAuthenticated) {
      navigate('/')
    }
  }, [isAuthenticated, navigate])

  useEffect(() => {
    // 清除错误信息当组件卸载时
    return () => {
      dispatch(clearError())
    }
  }, [dispatch])

  const validateForm = () => {
    const errors = {}
    
    if (!formData.name.trim()) {
      errors.name = '请输入您的姓名'
    } else if (formData.name.trim().length < 2) {
      errors.name = '姓名至少2个字符'
    }
    
    if (!formData.email) {
      errors.email = '请输入邮箱地址'
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      errors.email = '请输入有效的邮箱地址'
    }
    
    if (!formData.password) {
      errors.password = '请输入密码'
    } else if (formData.password.length < 6) {
      errors.password = '密码至少6位字符'
    } else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(formData.password)) {
      errors.password = '密码需包含大小写字母和数字'
    }
    
    if (!formData.confirmPassword) {
      errors.confirmPassword = '请确认密码'
    } else if (formData.password !== formData.confirmPassword) {
      errors.confirmPassword = '密码不匹配'
    }
    
    if (!formData.agreeToTerms) {
      errors.agreeToTerms = '请同意服务条款'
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
      await dispatch(registerUser({
        name: formData.name.trim(),
        email: formData.email,
        password: formData.password
      })).unwrap()
      
      dispatch(addNotification({
        type: 'success',
        title: '注册成功',
        message: '欢迎加入ModernShop！'
      }))
      
      navigate('/')
    } catch (error) {
      // 错误已经在slice中处理
    }
  }

  return (
    <div className="register-page">
      <div className="register-container">
        <div className="register-card">
          {/* Left Side - Info */}
          <div className="register-info-section">
            <div className="info-content">
              <h2 className="info-title">加入我们</h2>
              <p className="info-description">
                注册ModernShop账户，享受完整的购物体验
              </p>
              <div className="info-features">
                <div className="feature-item">
                  <span className="feature-icon">🎁</span>
                  <span>新用户专属优惠</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">📱</span>
                  <span>跨平台同步购物车</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">💎</span>
                  <span>会员专享特权</span>
                </div>
                <div className="feature-item">
                  <span className="feature-icon">🔔</span>
                  <span>个性化推荐</span>
                </div>
              </div>
            </div>
            <div className="info-image">
              <img 
                src="https://picsum.photos/400/300?random=register" 
                alt="Register" 
              />
            </div>
          </div>

          {/* Right Side - Form */}
          <div className="register-form-section">
            <div className="register-header">
              <h1 className="register-title">创建账户</h1>
              <p className="register-subtitle">
                填写信息完成注册
              </p>
            </div>

            <form onSubmit={handleSubmit} className="register-form">
              {error && (
                <div className="error-message">
                  <span className="error-icon">⚠️</span>
                  {error}
                </div>
              )}

              <div className="form-group">
                <label htmlFor="name" className="form-label">
                  姓名
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className={`form-control ${formErrors.name ? 'error' : ''}`}
                  placeholder="请输入您的姓名"
                  autoComplete="name"
                />
                {formErrors.name && (
                  <span className="field-error">{formErrors.name}</span>
                )}
              </div>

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
                    placeholder="请输入密码（至少6位）"
                    autoComplete="new-password"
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

              <div className="form-group">
                <label htmlFor="confirmPassword" className="form-label">
                  确认密码
                </label>
                <div className="password-input-container">
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    id="confirmPassword"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className={`form-control ${formErrors.confirmPassword ? 'error' : ''}`}
                    placeholder="请再次输入密码"
                    autoComplete="new-password"
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? '🙈' : '👁️'}
                  </button>
                </div>
                {formErrors.confirmPassword && (
                  <span className="field-error">{formErrors.confirmPassword}</span>
                )}
              </div>

              <div className="form-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="agreeToTerms"
                    checked={formData.agreeToTerms}
                    onChange={handleChange}
                  />
                  <span className="checkbox-custom"></span>
                  我同意
                  <Link to="/terms" className="terms-link">服务条款</Link>
                  和
                  <Link to="/privacy" className="terms-link">隐私政策</Link>
                </label>
                {formErrors.agreeToTerms && (
                  <span className="field-error">{formErrors.agreeToTerms}</span>
                )}
              </div>

              <button
                type="submit"
                className="btn btn-primary btn-lg btn-block"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <LoadingSpinner size="small" />
                    <span>注册中...</span>
                  </>
                ) : (
                  '创建账户'
                )}
              </button>

              <div className="register-divider">
                <span>或</span>
              </div>

              <div className="social-register">
                <button type="button" className="social-btn social-btn--wechat">
                  <span className="social-icon">💬</span>
                  微信注册
                </button>
                <button type="button" className="social-btn social-btn--qq">
                  <span className="social-icon">🐧</span>
                  QQ注册
                </button>
              </div>
            </form>

            <div className="register-footer">
              <p>
                已有账户？
                <Link to="/login" className="login-link">
                  立即登录
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Register

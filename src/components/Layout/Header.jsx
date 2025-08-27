import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import { logout } from '../../store/slices/authSlice'
import { toggleTheme, toggleMobileMenu } from '../../store/slices/uiSlice'
import './Header.css'

const Header = () => {
  const navigate = useNavigate()
  const dispatch = useDispatch()
  const [searchQuery, setSearchQuery] = useState('')
  
  const { user, isAuthenticated } = useSelector(state => state.auth)
  const { totalItems } = useSelector(state => state.cart)
  const { theme, mobileMenuOpen } = useSelector(state => state.ui)

  const handleSearch = (e) => {
    e.preventDefault()
    if (searchQuery.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchQuery.trim())}`)
      setSearchQuery('')
    }
  }

  const handleLogout = () => {
    dispatch(logout())
    navigate('/')
  }

  return (
    <header className={`header ${theme}`}>
      <div className="header__container">
        {/* Logo */}
        <Link to="/" className="header__logo">
          <span className="header__logo-icon">🛍️</span>
          <span className="header__logo-text">ModernShop</span>
        </Link>

        {/* Search Bar */}
        <form className="header__search" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="搜索产品..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="header__search-input"
          />
          <button type="submit" className="header__search-btn">
            <span className="search-icon">🔍</span>
          </button>
        </form>

        {/* Navigation */}
        <nav className={`header__nav ${mobileMenuOpen ? 'header__nav--open' : ''}`}>
          <Link to="/products" className="header__nav-link">
            产品
          </Link>
          <Link to="/categories" className="header__nav-link">
            分类
          </Link>
          <Link to="/about" className="header__nav-link">
            关于我们
          </Link>
        </nav>

        {/* Actions */}
        <div className="header__actions">
          {/* Theme Toggle */}
          <button
            className="header__action-btn"
            onClick={() => dispatch(toggleTheme())}
            title={theme === 'light' ? '切换到深色模式' : '切换到浅色模式'}
          >
            {theme === 'light' ? '🌙' : '☀️'}
          </button>

          {/* Cart */}
          <Link to="/cart" className="header__cart">
            <span className="cart-icon">🛒</span>
            {totalItems > 0 && (
              <span className="cart-badge">{totalItems}</span>
            )}
          </Link>

          {/* User Menu */}
          {isAuthenticated ? (
            <div className="header__user-menu">
              <button className="header__user-btn">
                <img
                  src={user?.avatar || 'https://picsum.photos/40/40?random=user'}
                  alt={user?.name}
                  className="user-avatar"
                />
                <span className="user-name">{user?.name}</span>
                <span className="dropdown-arrow">▼</span>
              </button>
              <div className="header__dropdown">
                <Link to="/profile" className="dropdown-item">
                  个人资料
                </Link>
                <Link to="/orders" className="dropdown-item">
                  我的订单
                </Link>
                <Link to="/settings" className="dropdown-item">
                  设置
                </Link>
                <hr className="dropdown-divider" />
                <button onClick={handleLogout} className="dropdown-item">
                  退出登录
                </button>
              </div>
            </div>
          ) : (
            <div className="header__auth">
              <Link to="/login" className="header__auth-link">
                登录
              </Link>
              <Link to="/register" className="header__auth-btn">
                注册
              </Link>
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button
            className="header__mobile-toggle"
            onClick={() => dispatch(toggleMobileMenu())}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header

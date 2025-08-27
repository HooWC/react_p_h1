import { Link, useRouteError } from 'react-router-dom'
import './NotFound.css'

const NotFound = () => {
  const error = useRouteError()
  
  return (
    <div className="not-found-page">
      <div className="container">
        <div className="not-found-content">
          <div className="error-animation">
            <div className="error-number">404</div>
            <div className="error-icon">🔍</div>
          </div>
          
          <div className="error-text">
            <h1 className="error-title">页面未找到</h1>
            <p className="error-description">
              {error?.statusText || error?.message || '抱歉，您访问的页面不存在或已被移除。'}
            </p>
          </div>

          <div className="error-actions">
            <Link to="/" className="btn btn-primary btn-lg">
              返回首页
            </Link>
            <Link to="/products" className="btn btn-outline btn-lg">
              浏览产品
            </Link>
          </div>

          <div className="helpful-links">
            <h3>您可能在寻找：</h3>
            <div className="links-grid">
              <Link to="/products" className="helpful-link">
                <span className="link-icon">🛍️</span>
                <span>所有产品</span>
              </Link>
              <Link to="/cart" className="helpful-link">
                <span className="link-icon">🛒</span>
                <span>购物车</span>
              </Link>
              <Link to="/about" className="helpful-link">
                <span className="link-icon">ℹ️</span>
                <span>关于我们</span>
              </Link>
              <Link to="/contact" className="helpful-link">
                <span className="link-icon">📞</span>
                <span>联系我们</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NotFound

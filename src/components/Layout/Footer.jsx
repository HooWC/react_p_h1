import { Link } from 'react-router-dom'
import './Footer.css'

const Footer = () => {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer__container">
        {/* Main Footer Content */}
        <div className="footer__main">
          {/* Company Info */}
          <div className="footer__section">
            <div className="footer__logo">
              <span className="footer__logo-icon">🛍️</span>
              <span className="footer__logo-text">ModernShop</span>
            </div>
            <p className="footer__description">
              现代化的购物平台，为您提供优质的产品和服务。
              致力于打造最佳的购物体验。
            </p>
            <div className="footer__social">
              <a href="#" className="footer__social-link" aria-label="微信">
                💬
              </a>
              <a href="#" className="footer__social-link" aria-label="微博">
                🐦
              </a>
              <a href="#" className="footer__social-link" aria-label="QQ">
                🐧
              </a>
              <a href="#" className="footer__social-link" aria-label="邮箱">
                📧
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer__section">
            <h3 className="footer__title">快速链接</h3>
            <ul className="footer__links">
              <li>
                <Link to="/products" className="footer__link">
                  产品中心
                </Link>
              </li>
              <li>
                <Link to="/categories" className="footer__link">
                  产品分类
                </Link>
              </li>
              <li>
                <Link to="/deals" className="footer__link">
                  特价优惠
                </Link>
              </li>
              <li>
                <Link to="/new-arrivals" className="footer__link">
                  新品上市
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="footer__section">
            <h3 className="footer__title">客户服务</h3>
            <ul className="footer__links">
              <li>
                <Link to="/help" className="footer__link">
                  帮助中心
                </Link>
              </li>
              <li>
                <Link to="/shipping" className="footer__link">
                  配送信息
                </Link>
              </li>
              <li>
                <Link to="/returns" className="footer__link">
                  退换货政策
                </Link>
              </li>
              <li>
                <Link to="/contact" className="footer__link">
                  联系我们
                </Link>
              </li>
            </ul>
          </div>

          {/* About */}
          <div className="footer__section">
            <h3 className="footer__title">关于我们</h3>
            <ul className="footer__links">
              <li>
                <Link to="/about" className="footer__link">
                  公司介绍
                </Link>
              </li>
              <li>
                <Link to="/careers" className="footer__link">
                  招聘信息
                </Link>
              </li>
              <li>
                <Link to="/news" className="footer__link">
                  新闻动态
                </Link>
              </li>
              <li>
                <Link to="/investors" className="footer__link">
                  投资者关系
                </Link>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="footer__section">
            <h3 className="footer__title">订阅资讯</h3>
            <p className="footer__newsletter-text">
              订阅我们的邮件列表，获取最新优惠和产品信息
            </p>
            <form className="footer__newsletter">
              <input
                type="email"
                placeholder="输入您的邮箱"
                className="footer__newsletter-input"
              />
              <button type="submit" className="footer__newsletter-btn">
                订阅
              </button>
            </form>
            <div className="footer__features">
              <div className="footer__feature">
                <span className="footer__feature-icon">🚚</span>
                <span className="footer__feature-text">免费配送</span>
              </div>
              <div className="footer__feature">
                <span className="footer__feature-icon">🔒</span>
                <span className="footer__feature-text">安全支付</span>
              </div>
              <div className="footer__feature">
                <span className="footer__feature-icon">↩️</span>
                <span className="footer__feature-text">30天退货</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="footer__bottom">
          <div className="footer__bottom-content">
            <div className="footer__copyright">
              <p>&copy; {currentYear} ModernShop. 保留所有权利。</p>
            </div>
            <div className="footer__legal">
              <Link to="/privacy" className="footer__legal-link">
                隐私政策
              </Link>
              <Link to="/terms" className="footer__legal-link">
                服务条款
              </Link>
              <Link to="/cookies" className="footer__legal-link">
                Cookie政策
              </Link>
            </div>
            <div className="footer__payment">
              <span className="footer__payment-text">支持支付方式：</span>
              <div className="footer__payment-icons">
                <span className="payment-icon">💳</span>
                <span className="payment-icon">💰</span>
                <span className="payment-icon">📱</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer

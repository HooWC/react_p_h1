import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { fetchProducts, fetchCategories } from '../../store/slices/productSlice'
import { addToCartLocal } from '../../store/slices/cartSlice'
import { addNotification } from '../../store/slices/uiSlice'
import LoadingSpinner from '../../components/UI/LoadingSpinner'
import './Home.css'

const Home = () => {
  const dispatch = useDispatch()
  const { products, categories, isLoading } = useSelector(state => state.products)
  const { theme } = useSelector(state => state.ui)

  useEffect(() => {
    dispatch(fetchProducts({ page: 1, limit: 8 }))
    dispatch(fetchCategories())
  }, [dispatch])

  const handleAddToCart = (product) => {
    dispatch(addToCartLocal({ product, quantity: 1 }))
    dispatch(addNotification({
      type: 'success',
      title: '添加成功',
      message: `${product.title} 已添加到购物车`
    }))
  }

  const featuredProducts = products.slice(0, 4)
  const popularProducts = products.slice(4, 8)

  if (isLoading) {
    return <LoadingSpinner overlay text="正在加载首页内容..." />
  }

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero__content">
          <div className="hero__text">
            <h1 className="hero__title">
              现代化购物体验
              <span className="hero__title-highlight">从这里开始</span>
            </h1>
            <p className="hero__description">
              发现精选产品，享受优质服务。我们为您提供最佳的购物体验，
              从时尚单品到科技产品，应有尽有。
            </p>
            <div className="hero__actions">
              <Link to="/products" className="btn btn-primary btn-lg">
                开始购物
              </Link>
              <Link to="/about" className="btn btn-outline btn-lg">
                了解更多
              </Link>
            </div>
          </div>
          <div className="hero__image">
            <img 
              src="https://picsum.photos/600/400?random=hero" 
              alt="Hero" 
              className="hero__img"
            />
            <div className="hero__image-overlay"></div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <div className="features__grid">
            <div className="feature-card">
              <div className="feature-card__icon">🚚</div>
              <h3 className="feature-card__title">免费配送</h3>
              <p className="feature-card__description">
                满199元即享免费配送服务
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-card__icon">🔒</div>
              <h3 className="feature-card__title">安全支付</h3>
              <p className="feature-card__description">
                多种支付方式，交易安全有保障
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-card__icon">↩️</div>
              <h3 className="feature-card__title">30天退货</h3>
              <p className="feature-card__description">
                30天无理由退货，购物无忧
              </p>
            </div>
            <div className="feature-card">
              <div className="feature-card__icon">⭐</div>
              <h3 className="feature-card__title">品质保证</h3>
              <p className="feature-card__description">
                严选优质产品，品质有保证
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="categories-section">
        <div className="container">
          <h2 className="section-title">热门分类</h2>
          <div className="categories-grid">
            {categories.map(category => (
              <Link 
                key={category.id}
                to={`/products?category=${category.slug}`}
                className="category-card"
              >
                <div className="category-card__image">
                  <img 
                    src={`https://picsum.photos/300/200?random=${category.id}`}
                    alt={category.name}
                  />
                </div>
                <div className="category-card__content">
                  <h3 className="category-card__title">{category.name}</h3>
                  <span className="category-card__arrow">→</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured-products">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">精选产品</h2>
            <Link to="/products" className="section-link">
              查看全部 →
            </Link>
          </div>
          <div className="products-grid">
            {featuredProducts.map(product => (
              <ProductCard 
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Popular Products */}
      <section className="popular-products">
        <div className="container">
          <div className="section-header">
            <h2 className="section-title">热门产品</h2>
            <Link to="/products?sort=popular" className="section-link">
              查看全部 →
            </Link>
          </div>
          <div className="products-grid">
            {popularProducts.map(product => (
              <ProductCard 
                key={product.id}
                product={product}
                onAddToCart={handleAddToCart}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="newsletter">
        <div className="container">
          <div className="newsletter__content">
            <h2 className="newsletter__title">订阅我们的邮件</h2>
            <p className="newsletter__description">
              获取最新优惠信息和新品推荐
            </p>
            <form className="newsletter__form">
              <input 
                type="email" 
                placeholder="输入您的邮箱地址"
                className="newsletter__input"
              />
              <button type="submit" className="btn btn-primary">
                订阅
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}

// 产品卡片组件
const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div className="product-card">
      <div className="product-card__image">
        <img src={product.image} alt={product.title} />
        <div className="product-card__overlay">
          <button 
            className="btn btn-primary btn-sm"
            onClick={() => onAddToCart(product)}
          >
            加入购物车
          </button>
          <Link 
            to={`/products/${product.id}`}
            className="btn btn-outline btn-sm"
          >
            查看详情
          </Link>
        </div>
        {product.tags && product.tags.length > 0 && (
          <div className="product-card__badges">
            {product.tags.map((tag, index) => (
              <span key={index} className="product-badge">{tag}</span>
            ))}
          </div>
        )}
      </div>
      <div className="product-card__content">
        <h3 className="product-card__title">{product.title}</h3>
        <div className="product-card__rating">
          <span className="rating">★★★★☆</span>
          <span className="rating-count">({product.rating?.count || 0})</span>
        </div>
        <div className="product-card__price">
          <span className="price">¥{product.price}</span>
        </div>
      </div>
    </div>
  )
}

export default Home

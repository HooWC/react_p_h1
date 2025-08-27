import { Link } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { openModal } from '../../store/slices/uiSlice'
import './ProductCard.css'

const ProductCard = ({ product, viewMode = 'grid', onAddToCart }) => {
  const dispatch = useDispatch()

  const handleQuickView = () => {
    dispatch(openModal({
      type: 'product-quick-view',
      data: product
    }))
  }

  const handleAddToCart = (e) => {
    e.preventDefault()
    onAddToCart(product)
  }

  if (viewMode === 'list') {
    return (
      <div className="product-card product-card--list">
        <div className="product-card__image">
          <img src={product.image} alt={product.title} />
          {product.tags && product.tags.length > 0 && (
            <div className="product-card__badges">
              {product.tags.slice(0, 2).map((tag, index) => (
                <span key={index} className="product-badge">{tag}</span>
              ))}
            </div>
          )}
        </div>
        
        <div className="product-card__content">
          <div className="product-card__main">
            <Link to={`/products/${product.id}`} className="product-card__title">
              {product.title}
            </Link>
            <p className="product-card__description">
              {product.description}
            </p>
            <div className="product-card__meta">
              <div className="product-card__rating">
                <span className="rating">★★★★☆</span>
                <span className="rating-text">
                  {product.rating?.rate || '4.0'} ({product.rating?.count || 0} 评价)
                </span>
              </div>
              <div className="product-card__category">
                分类: {product.category}
              </div>
            </div>
          </div>
          
          <div className="product-card__actions">
            <div className="product-card__price">
              <span className="price">¥{product.price}</span>
              {product.originalPrice && (
                <span className="original-price">¥{product.originalPrice}</span>
              )}
            </div>
            <div className="product-card__buttons">
              <button 
                className="btn btn-outline btn-sm"
                onClick={handleQuickView}
              >
                快速查看
              </button>
              <button 
                className="btn btn-primary btn-sm"
                onClick={handleAddToCart}
              >
                加入购物车
              </button>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="product-card product-card--grid">
      <div className="product-card__image">
        <img src={product.image} alt={product.title} />
        
        <div className="product-card__overlay">
          <button 
            className="btn btn-primary btn-sm"
            onClick={handleAddToCart}
          >
            加入购物车
          </button>
          <button 
            className="btn btn-outline btn-sm"
            onClick={handleQuickView}
          >
            快速查看
          </button>
          <Link 
            to={`/products/${product.id}`}
            className="btn btn-ghost btn-sm"
          >
            查看详情
          </Link>
        </div>

        {product.tags && product.tags.length > 0 && (
          <div className="product-card__badges">
            {product.tags.slice(0, 2).map((tag, index) => (
              <span key={index} className="product-badge">{tag}</span>
            ))}
          </div>
        )}

        {!product.inStock && (
          <div className="product-card__sold-out">
            <span>售罄</span>
          </div>
        )}
      </div>

      <div className="product-card__content">
        <Link to={`/products/${product.id}`} className="product-card__title">
          {product.title}
        </Link>
        
        <div className="product-card__rating">
          <span className="rating">★★★★☆</span>
          <span className="rating-count">({product.rating?.count || 0})</span>
        </div>

        <div className="product-card__price">
          <span className="price">¥{product.price}</span>
          {product.originalPrice && (
            <span className="original-price">¥{product.originalPrice}</span>
          )}
        </div>

        <div className="product-card__quick-actions">
          <button 
            className="quick-action-btn"
            onClick={handleQuickView}
            title="快速查看"
          >
            👁️
          </button>
          <button 
            className="quick-action-btn"
            onClick={handleAddToCart}
            title="加入购物车"
          >
            🛒
          </button>
          <button 
            className="quick-action-btn"
            title="添加到收藏夹"
          >
            ❤️
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard

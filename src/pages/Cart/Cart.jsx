import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { 
  updateQuantityLocal, 
  removeItemLocal, 
  clearCartLocal 
} from '../../store/slices/cartSlice'
import { addNotification, openModal } from '../../store/slices/uiSlice'
import './Cart.css'

const Cart = () => {
  const dispatch = useDispatch()
  const { items, totalItems, totalPrice } = useSelector(state => state.cart)
  const { isAuthenticated } = useSelector(state => state.auth)

  const handleUpdateQuantity = (itemId, quantity) => {
    if (quantity < 1) {
      handleRemoveItem(itemId)
      return
    }
    
    dispatch(updateQuantityLocal({ itemId, quantity }))
    dispatch(addNotification({
      type: 'success',
      message: '数量已更新'
    }))
  }

  const handleRemoveItem = (itemId) => {
    dispatch(openModal({
      type: 'confirm',
      data: {
        title: '确认移除',
        message: '确定要从购物车中移除此商品吗？',
        confirmText: '移除',
        cancelText: '取消',
        onConfirm: () => {
          dispatch(removeItemLocal(itemId))
          dispatch(addNotification({
            type: 'success',
            message: '商品已从购物车中移除'
          }))
        }
      }
    }))
  }

  const handleClearCart = () => {
    dispatch(openModal({
      type: 'confirm',
      data: {
        title: '清空购物车',
        message: '确定要清空购物车中的所有商品吗？此操作无法撤销。',
        confirmText: '清空',
        cancelText: '取消',
        onConfirm: () => {
          dispatch(clearCartLocal())
          dispatch(addNotification({
            type: 'success',
            message: '购物车已清空'
          }))
        }
      }
    }))
  }

  const shippingCost = totalPrice > 199 ? 0 : 10
  const finalTotal = totalPrice + shippingCost

  if (items.length === 0) {
    return (
      <div className="cart-page">
        <div className="container">
          <div className="empty-cart">
            <div className="empty-cart__icon">🛒</div>
            <h2 className="empty-cart__title">购物车是空的</h2>
            <p className="empty-cart__description">
              您的购物车中没有商品，去看看有什么想要的吧！
            </p>
            <Link to="/products" className="btn btn-primary btn-lg">
              开始购物
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="cart-page">
      <div className="container">
        <div className="cart-header">
          <h1 className="cart-title">购物车</h1>
          <button 
            className="clear-cart-btn"
            onClick={handleClearCart}
          >
            清空购物车
          </button>
        </div>

        <div className="cart-content">
          {/* Cart Items */}
          <div className="cart-items">
            <div className="cart-items-header">
              <div className="item-info-col">商品信息</div>
              <div className="item-price-col">单价</div>
              <div className="item-quantity-col">数量</div>
              <div className="item-total-col">小计</div>
              <div className="item-actions-col">操作</div>
            </div>

            <div className="cart-items-list">
              {items.map(item => (
                <CartItem
                  key={item.id}
                  item={item}
                  onUpdateQuantity={handleUpdateQuantity}
                  onRemove={handleRemoveItem}
                />
              ))}
            </div>
          </div>

          {/* Cart Summary */}
          <div className="cart-summary">
            <div className="summary-card">
              <h3 className="summary-title">订单摘要</h3>
              
              <div className="summary-details">
                <div className="summary-row">
                  <span>商品总数</span>
                  <span>{totalItems} 件</span>
                </div>
                <div className="summary-row">
                  <span>商品总价</span>
                  <span>¥{totalPrice.toFixed(2)}</span>
                </div>
                <div className="summary-row">
                  <span>配送费用</span>
                  <span>
                    {shippingCost === 0 ? (
                      <span className="free-shipping">免费</span>
                    ) : (
                      `¥${shippingCost.toFixed(2)}`
                    )}
                  </span>
                </div>
                {shippingCost > 0 && (
                  <div className="shipping-notice">
                    <small>满199元免配送费</small>
                  </div>
                )}
                <hr className="summary-divider" />
                <div className="summary-row summary-total">
                  <span>总计</span>
                  <span>¥{finalTotal.toFixed(2)}</span>
                </div>
              </div>

              <div className="summary-actions">
                {isAuthenticated ? (
                  <button className="btn btn-primary btn-lg btn-block">
                    去结算
                  </button>
                ) : (
                  <>
                    <p className="auth-notice">
                      请先登录账户以继续结算
                    </p>
                    <Link 
                      to="/login" 
                      className="btn btn-primary btn-lg btn-block"
                    >
                      立即登录
                    </Link>
                  </>
                )}
                <Link 
                  to="/products" 
                  className="btn btn-outline btn-block"
                >
                  继续购物
                </Link>
              </div>
            </div>

            {/* Promotional Banner */}
            <div className="promo-banner">
              <h4>享受更多优惠</h4>
              <ul>
                <li>✅ 免费配送（满199元）</li>
                <li>✅ 30天无理由退货</li>
                <li>✅ 品质保证</li>
                <li>✅ 7x24小时客服</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Recommended Products */}
        <div className="recommended-section">
          <h3 className="section-title">您可能还喜欢</h3>
          <div className="recommended-products">
            {/* 这里可以添加推荐产品 */}
            <p className="coming-soon">推荐商品功能即将推出...</p>
          </div>
        </div>
      </div>
    </div>
  )
}

// 购物车商品项组件
const CartItem = ({ item, onUpdateQuantity, onRemove }) => {
  const { product, quantity } = item
  const itemTotal = product.price * quantity

  return (
    <div className="cart-item">
      <div className="item-info">
        <div className="item-image">
          <img src={product.image} alt={product.title} />
        </div>
        <div className="item-details">
          <h4 className="item-title">{product.title}</h4>
          <p className="item-description">
            {product.description?.substring(0, 100)}...
          </p>
          <div className="item-tags">
            {product.tags?.map((tag, index) => (
              <span key={index} className="item-tag">{tag}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="item-price">
        <span className="price">¥{product.price}</span>
        {product.originalPrice && (
          <span className="original-price">¥{product.originalPrice}</span>
        )}
      </div>

      <div className="item-quantity">
        <div className="quantity-controls">
          <button 
            className="quantity-btn"
            onClick={() => onUpdateQuantity(item.id, quantity - 1)}
            disabled={quantity <= 1}
          >
            -
          </button>
          <input 
            type="number"
            value={quantity}
            onChange={(e) => onUpdateQuantity(item.id, parseInt(e.target.value) || 1)}
            className="quantity-input"
            min="1"
            max="99"
          />
          <button 
            className="quantity-btn"
            onClick={() => onUpdateQuantity(item.id, quantity + 1)}
          >
            +
          </button>
        </div>
      </div>

      <div className="item-total">
        <span className="total-price">¥{itemTotal.toFixed(2)}</span>
      </div>

      <div className="item-actions">
        <button 
          className="remove-btn"
          onClick={() => onRemove(item.id)}
          title="移除商品"
        >
          🗑️
        </button>
      </div>
    </div>
  )
}

export default Cart

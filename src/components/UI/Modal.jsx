import { useEffect } from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { closeModal } from '../../store/slices/uiSlice'
import './Modal.css'

const Modal = () => {
  const dispatch = useDispatch()
  const { modal } = useSelector(state => state.ui)

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === 'Escape' && modal.isOpen) {
        dispatch(closeModal())
      }
    }

    if (modal.isOpen) {
      document.addEventListener('keydown', handleEscape)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = 'unset'
    }

    return () => {
      document.removeEventListener('keydown', handleEscape)
      document.body.style.overflow = 'unset'
    }
  }, [modal.isOpen, dispatch])

  if (!modal.isOpen) return null

  const handleBackdropClick = (e) => {
    if (e.target === e.currentTarget) {
      dispatch(closeModal())
    }
  }

  const renderModalContent = () => {
    switch (modal.type) {
      case 'confirm':
        return <ConfirmModal data={modal.data} />
      case 'product-quick-view':
        return <ProductQuickView data={modal.data} />
      case 'image-gallery':
        return <ImageGallery data={modal.data} />
      default:
        return <div>未知模态框类型</div>
    }
  }

  return (
    <div className="modal-overlay" onClick={handleBackdropClick}>
      <div className="modal-container">
        <button
          className="modal-close"
          onClick={() => dispatch(closeModal())}
          aria-label="关闭模态框"
        >
          ✕
        </button>
        <div className="modal-content">
          {renderModalContent()}
        </div>
      </div>
    </div>
  )
}

// 确认对话框组件
const ConfirmModal = ({ data }) => {
  const dispatch = useDispatch()
  
  const handleConfirm = () => {
    if (data.onConfirm) {
      data.onConfirm()
    }
    dispatch(closeModal())
  }

  const handleCancel = () => {
    if (data.onCancel) {
      data.onCancel()
    }
    dispatch(closeModal())
  }

  return (
    <div className="confirm-modal">
      <div className="confirm-modal__header">
        <h3 className="confirm-modal__title">
          {data.title || '确认操作'}
        </h3>
      </div>
      <div className="confirm-modal__body">
        <p className="confirm-modal__message">
          {data.message || '您确定要执行此操作吗？'}
        </p>
      </div>
      <div className="confirm-modal__footer">
        <button 
          className="btn btn-ghost"
          onClick={handleCancel}
        >
          {data.cancelText || '取消'}
        </button>
        <button 
          className="btn btn-primary"
          onClick={handleConfirm}
        >
          {data.confirmText || '确认'}
        </button>
      </div>
    </div>
  )
}

// 产品快速查看组件
const ProductQuickView = ({ data }) => {
  const dispatch = useDispatch()
  
  if (!data) return null

  return (
    <div className="product-quick-view">
      <div className="product-quick-view__image">
        <img src={data.image} alt={data.title} />
      </div>
      <div className="product-quick-view__info">
        <h2 className="product-quick-view__title">{data.title}</h2>
        <div className="product-quick-view__price">
          ¥{data.price}
        </div>
        <div className="product-quick-view__rating">
          <span className="rating">★★★★☆</span>
          <span className="rating-text">({data.rating?.count || 0} 评价)</span>
        </div>
        <p className="product-quick-view__description">
          {data.description}
        </p>
        <div className="product-quick-view__actions">
          <button className="btn btn-outline">
            查看详情
          </button>
          <button className="btn btn-primary">
            加入购物车
          </button>
        </div>
      </div>
    </div>
  )
}

// 图片画廊组件
const ImageGallery = ({ data }) => {
  if (!data?.images) return null

  return (
    <div className="image-gallery">
      <div className="image-gallery__main">
        <img src={data.currentImage || data.images[0]} alt="Gallery" />
      </div>
      {data.images.length > 1 && (
        <div className="image-gallery__thumbnails">
          {data.images.map((image, index) => (
            <img
              key={index}
              src={image}
              alt={`Gallery ${index + 1}`}
              className="image-gallery__thumbnail"
            />
          ))}
        </div>
      )}
    </div>
  )
}

export default Modal

import './LoadingSpinner.css'

const LoadingSpinner = ({ size = 'medium', overlay = false, text = '加载中...' }) => {
  if (overlay) {
    return (
      <div className="loading-overlay">
        <div className="loading-container">
          <div className={`spinner spinner--${size}`}>
            <div className="spinner__circle"></div>
            <div className="spinner__circle"></div>
            <div className="spinner__circle"></div>
            <div className="spinner__circle"></div>
          </div>
          {text && <p className="loading-text">{text}</p>}
        </div>
      </div>
    )
  }

  return (
    <div className={`spinner spinner--${size}`}>
      <div className="spinner__circle"></div>
      <div className="spinner__circle"></div>
      <div className="spinner__circle"></div>
      <div className="spinner__circle"></div>
    </div>
  )
}

export default LoadingSpinner

import { useState } from 'react'
import './ProductFilter.css'

const ProductFilter = ({ categories, filters, onFilterChange }) => {
  const [priceRange, setPriceRange] = useState([0, 1000])
  const [localFilters, setLocalFilters] = useState(filters)

  const handleCategoryChange = (categorySlug) => {
    const newCategory = filters.category === categorySlug ? '' : categorySlug
    onFilterChange({ ...filters, category: newCategory })
  }

  const handlePriceChange = (index, value) => {
    const newRange = [...priceRange]
    newRange[index] = parseInt(value) || 0
    setPriceRange(newRange)
    
    // 防抖处理
    clearTimeout(window.priceTimeout)
    window.priceTimeout = setTimeout(() => {
      onFilterChange({ ...filters, priceRange: newRange })
    }, 500)
  }

  const handleClearFilters = () => {
    const clearedFilters = {
      category: '',
      search: '',
      priceRange: [0, 1000],
      sortBy: 'newest'
    }
    setLocalFilters(clearedFilters)
    setPriceRange([0, 1000])
    onFilterChange(clearedFilters)
  }

  const hasActiveFilters = filters.category || filters.search || 
    (filters.priceRange && (filters.priceRange[0] > 0 || filters.priceRange[1] < 1000))

  return (
    <div className="product-filter">
      <div className="filter-header">
        <h3 className="filter-title">筛选条件</h3>
        {hasActiveFilters && (
          <button 
            className="clear-filters-btn"
            onClick={handleClearFilters}
          >
            清除所有
          </button>
        )}
      </div>

      {/* 分类筛选 */}
      <div className="filter-section">
        <h4 className="filter-subtitle">产品分类</h4>
        <div className="filter-group">
          <div className="filter-item">
            <input
              type="radio"
              id="category-all"
              name="category"
              checked={!filters.category}
              onChange={() => handleCategoryChange('')}
              className="filter-radio"
            />
            <label htmlFor="category-all" className="filter-label">
              全部分类
            </label>
          </div>
          {categories.map(category => (
            <div key={category.id} className="filter-item">
              <input
                type="radio"
                id={`category-${category.slug}`}
                name="category"
                checked={filters.category === category.slug}
                onChange={() => handleCategoryChange(category.slug)}
                className="filter-radio"
              />
              <label 
                htmlFor={`category-${category.slug}`} 
                className="filter-label"
              >
                {category.name}
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* 价格范围 */}
      <div className="filter-section">
        <h4 className="filter-subtitle">价格范围</h4>
        <div className="price-range">
          <div className="price-inputs">
            <input
              type="number"
              placeholder="最低价"
              value={priceRange[0]}
              onChange={(e) => handlePriceChange(0, e.target.value)}
              className="price-input"
              min="0"
            />
            <span className="price-separator">-</span>
            <input
              type="number"
              placeholder="最高价"
              value={priceRange[1]}
              onChange={(e) => handlePriceChange(1, e.target.value)}
              className="price-input"
              min="0"
            />
          </div>
          <div className="price-range-sliders">
            <input
              type="range"
              min="0"
              max="1000"
              value={priceRange[0]}
              onChange={(e) => handlePriceChange(0, e.target.value)}
              className="range-slider"
            />
            <input
              type="range"
              min="0"
              max="1000"
              value={priceRange[1]}
              onChange={(e) => handlePriceChange(1, e.target.value)}
              className="range-slider"
            />
          </div>
          <div className="price-display">
            ¥{priceRange[0]} - ¥{priceRange[1]}
          </div>
        </div>
      </div>

      {/* 评分筛选 */}
      <div className="filter-section">
        <h4 className="filter-subtitle">用户评分</h4>
        <div className="filter-group">
          {[5, 4, 3, 2, 1].map(rating => (
            <div key={rating} className="filter-item">
              <input
                type="checkbox"
                id={`rating-${rating}`}
                className="filter-checkbox"
              />
              <label htmlFor={`rating-${rating}`} className="filter-label">
                <span className="rating-stars">
                  {'★'.repeat(rating)}{'☆'.repeat(5 - rating)}
                </span>
                <span className="rating-text">
                  {rating}星及以上
                </span>
              </label>
            </div>
          ))}
        </div>
      </div>

      {/* 品牌筛选 */}
      <div className="filter-section">
        <h4 className="filter-subtitle">热门品牌</h4>
        <div className="filter-group">
          {['Apple', 'Samsung', 'Nike', 'Adidas', 'Sony'].map(brand => (
            <div key={brand} className="filter-item">
              <input
                type="checkbox"
                id={`brand-${brand}`}
                className="filter-checkbox"
              />
              <label htmlFor={`brand-${brand}`} className="filter-label">
                {brand}
              </label>
              <span className="filter-count">(12)</span>
            </div>
          ))}
        </div>
      </div>

      {/* 特色筛选 */}
      <div className="filter-section">
        <h4 className="filter-subtitle">特色</h4>
        <div className="filter-group">
          <div className="filter-item">
            <input
              type="checkbox"
              id="free-shipping"
              className="filter-checkbox"
            />
            <label htmlFor="free-shipping" className="filter-label">
              免费配送
            </label>
          </div>
          <div className="filter-item">
            <input
              type="checkbox"
              id="on-sale"
              className="filter-checkbox"
            />
            <label htmlFor="on-sale" className="filter-label">
              促销商品
            </label>
          </div>
          <div className="filter-item">
            <input
              type="checkbox"
              id="new-arrival"
              className="filter-checkbox"
            />
            <label htmlFor="new-arrival" className="filter-label">
              新品上市
            </label>
          </div>
          <div className="filter-item">
            <input
              type="checkbox"
              id="in-stock"
              className="filter-checkbox"
            />
            <label htmlFor="in-stock" className="filter-label">
              现货
            </label>
          </div>
        </div>
      </div>

      {/* 应用筛选按钮 */}
      <div className="filter-actions">
        <button className="btn btn-primary btn-block">
          应用筛选
        </button>
      </div>
    </div>
  )
}

export default ProductFilter

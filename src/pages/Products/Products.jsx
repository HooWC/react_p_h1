import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useSearchParams } from 'react-router-dom'
import { fetchProducts, fetchCategories, setFilters } from '../../store/slices/productSlice'
import { addToCartLocal } from '../../store/slices/cartSlice'
import { addNotification } from '../../store/slices/uiSlice'
import LoadingSpinner from '../../components/UI/LoadingSpinner'
import ProductCard from '../../components/Product/ProductCard'
import ProductFilter from '../../components/Product/ProductFilter'
import './Products.css'

const Products = () => {
  const dispatch = useDispatch()
  const [searchParams, setSearchParams] = useSearchParams()
  const [viewMode, setViewMode] = useState('grid')
  
  const { 
    products, 
    categories, 
    isLoading, 
    pagination, 
    filters 
  } = useSelector(state => state.products)

  useEffect(() => {
    // 从URL参数更新filters
    const category = searchParams.get('category') || ''
    const search = searchParams.get('search') || ''
    const page = parseInt(searchParams.get('page')) || 1
    
    dispatch(setFilters({ category, search }))
    dispatch(fetchProducts({ page, category, search }))
    dispatch(fetchCategories())
  }, [searchParams, dispatch])

  const handleFilterChange = (newFilters) => {
    dispatch(setFilters(newFilters))
    
    // 更新URL参数
    const params = new URLSearchParams()
    if (newFilters.category) params.set('category', newFilters.category)
    if (newFilters.search) params.set('search', newFilters.search)
    params.set('page', '1')
    
    setSearchParams(params)
  }

  const handlePageChange = (page) => {
    const params = new URLSearchParams(searchParams)
    params.set('page', page.toString())
    setSearchParams(params)
  }

  const handleAddToCart = (product) => {
    dispatch(addToCartLocal({ product, quantity: 1 }))
    dispatch(addNotification({
      type: 'success',
      title: '添加成功',
      message: `${product.title} 已添加到购物车`
    }))
  }

  const handleSortChange = (sortBy) => {
    dispatch(setFilters({ ...filters, sortBy }))
    // 重新获取产品
    dispatch(fetchProducts({ 
      page: 1, 
      category: filters.category, 
      search: filters.search,
      sortBy 
    }))
  }

  return (
    <div className="products-page">
      <div className="container">
        {/* Page Header */}
        <div className="products-header">
          <h1 className="products-title">
            {filters.search ? `搜索结果: "${filters.search}"` : '所有产品'}
          </h1>
          <div className="products-actions">
            <div className="view-toggle">
              <button 
                className={`view-btn ${viewMode === 'grid' ? 'active' : ''}`}
                onClick={() => setViewMode('grid')}
                title="网格视图"
              >
                ⊞
              </button>
              <button 
                className={`view-btn ${viewMode === 'list' ? 'active' : ''}`}
                onClick={() => setViewMode('list')}
                title="列表视图"
              >
                ☰
              </button>
            </div>
            <select 
              className="sort-select"
              value={filters.sortBy}
              onChange={(e) => handleSortChange(e.target.value)}
            >
              <option value="newest">最新</option>
              <option value="price-low">价格: 低到高</option>
              <option value="price-high">价格: 高到低</option>
              <option value="popular">最受欢迎</option>
              <option value="rating">评分最高</option>
            </select>
          </div>
        </div>

        <div className="products-content">
          {/* Sidebar Filter */}
          <aside className="products-sidebar">
            <ProductFilter 
              categories={categories}
              filters={filters}
              onFilterChange={handleFilterChange}
            />
          </aside>

          {/* Main Content */}
          <main className="products-main">
            {isLoading ? (
              <div className="products-loading">
                <LoadingSpinner size="large" />
                <p>正在加载产品...</p>
              </div>
            ) : (
              <>
                {/* Results Info */}
                <div className="products-info">
                  <span className="results-count">
                    找到 {pagination.totalItems} 个产品
                  </span>
                  <span className="page-info">
                    第 {pagination.currentPage} 页，共 {pagination.totalPages} 页
                  </span>
                </div>

                {/* Products Grid/List */}
                {products.length > 0 ? (
                  <div className={`products-grid ${viewMode === 'list' ? 'products-list' : ''}`}>
                    {products.map(product => (
                      <ProductCard 
                        key={product.id}
                        product={product}
                        viewMode={viewMode}
                        onAddToCart={handleAddToCart}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="no-products">
                    <div className="no-products-icon">📦</div>
                    <h3>未找到产品</h3>
                    <p>请尝试调整筛选条件或搜索关键词</p>
                  </div>
                )}

                {/* Pagination */}
                {pagination.totalPages > 1 && (
                  <Pagination 
                    currentPage={pagination.currentPage}
                    totalPages={pagination.totalPages}
                    onPageChange={handlePageChange}
                  />
                )}
              </>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}

// 分页组件
const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const getPageNumbers = () => {
    const pages = []
    const showPages = 5
    let start = Math.max(1, currentPage - Math.floor(showPages / 2))
    let end = Math.min(totalPages, start + showPages - 1)
    
    if (end - start + 1 < showPages) {
      start = Math.max(1, end - showPages + 1)
    }
    
    for (let i = start; i <= end; i++) {
      pages.push(i)
    }
    
    return pages
  }

  return (
    <div className="pagination">
      <button 
        className="pagination-btn"
        disabled={currentPage === 1}
        onClick={() => onPageChange(currentPage - 1)}
      >
        ← 上一页
      </button>
      
      {getPageNumbers().map(page => (
        <button
          key={page}
          className={`pagination-btn ${page === currentPage ? 'active' : ''}`}
          onClick={() => onPageChange(page)}
        >
          {page}
        </button>
      ))}
      
      <button 
        className="pagination-btn"
        disabled={currentPage === totalPages}
        onClick={() => onPageChange(currentPage + 1)}
      >
        下一页 →
      </button>
    </div>
  )
}

export default Products

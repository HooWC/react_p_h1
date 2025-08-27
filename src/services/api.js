import axios from 'axios'

// 创建axios实例
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'https://fakestoreapi.com',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// 请求拦截器
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// 响应拦截器
api.interceptors.response.use(
  (response) => {
    return response
  },
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

// 模拟数据生成器
const generateMockData = () => {
  const categories = [
    { id: 1, name: '电子产品', slug: 'electronics' },
    { id: 2, name: '服装', slug: 'clothing' },
    { id: 3, name: '家居用品', slug: 'home' },
    { id: 4, name: '运动健身', slug: 'sports' },
    { id: 5, name: '美妆护肤', slug: 'beauty' },
  ]

  const products = Array.from({ length: 50 }, (_, index) => ({
    id: index + 1,
    title: `产品 ${index + 1}`,
    description: `这是产品 ${index + 1} 的详细描述，具有优质的品质和良好的用户体验。`,
    price: Math.floor(Math.random() * 500) + 50,
    image: `https://picsum.photos/400/400?random=${index + 1}`,
    category: categories[Math.floor(Math.random() * categories.length)].slug,
    rating: {
      rate: (Math.random() * 2 + 3).toFixed(1),
      count: Math.floor(Math.random() * 200) + 10,
    },
    inStock: Math.random() > 0.1,
    tags: ['热销', '新品', '推荐'].slice(0, Math.floor(Math.random() * 3) + 1),
  }))

  return { categories, products }
}

const { categories: mockCategories, products: mockProducts } = generateMockData()

// 认证API
export const authAPI = {
  // 登录
  login: async (credentials) => {
    // 模拟API调用
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    if (credentials.email === 'admin@example.com' && credentials.password === 'password') {
      return {
        data: {
          token: 'mock-jwt-token',
          user: {
            id: 1,
            name: '管理员',
            email: 'admin@example.com',
            avatar: 'https://picsum.photos/100/100?random=user',
            role: 'admin',
          },
        },
      }
    } else {
      throw new Error('邮箱或密码错误')
    }
  },

  // 注册
  register: async (userData) => {
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    return {
      data: {
        token: 'mock-jwt-token',
        user: {
          id: Date.now(),
          name: userData.name,
          email: userData.email,
          avatar: 'https://picsum.photos/100/100?random=newuser',
          role: 'user',
        },
      },
    }
  },

  // 获取用户信息
  getProfile: async () => {
    await new Promise(resolve => setTimeout(resolve, 500))
    
    return {
      data: {
        id: 1,
        name: '管理员',
        email: 'admin@example.com',
        avatar: 'https://picsum.photos/100/100?random=user',
        role: 'admin',
      },
    }
  },

  // 更新用户信息
  updateProfile: async (userData) => {
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    return {
      data: {
        ...userData,
        id: 1,
      },
    }
  },
}

// 产品API
export const productAPI = {
  // 获取产品列表
  getProducts: async ({ page = 1, category = '', search = '', limit = 12 } = {}) => {
    await new Promise(resolve => setTimeout(resolve, 800))
    
    let filteredProducts = mockProducts
    
    if (category) {
      filteredProducts = filteredProducts.filter(product => product.category === category)
    }
    
    if (search) {
      filteredProducts = filteredProducts.filter(product =>
        product.title.toLowerCase().includes(search.toLowerCase()) ||
        product.description.toLowerCase().includes(search.toLowerCase())
      )
    }
    
    const startIndex = (page - 1) * limit
    const endIndex = startIndex + limit
    const paginatedProducts = filteredProducts.slice(startIndex, endIndex)
    
    return {
      data: {
        products: paginatedProducts,
        pagination: {
          currentPage: page,
          totalPages: Math.ceil(filteredProducts.length / limit),
          totalItems: filteredProducts.length,
          itemsPerPage: limit,
        },
      },
    }
  },

  // 获取产品详情
  getProductById: async (id) => {
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const product = mockProducts.find(p => p.id === parseInt(id))
    if (!product) {
      throw new Error('产品未找到')
    }
    
    return {
      data: {
        ...product,
        relatedProducts: mockProducts
          .filter(p => p.category === product.category && p.id !== product.id)
          .slice(0, 4),
      },
    }
  },

  // 获取分类
  getCategories: async () => {
    await new Promise(resolve => setTimeout(resolve, 300))
    
    return {
      data: mockCategories,
    }
  },

  // 搜索产品
  searchProducts: async (query) => {
    await new Promise(resolve => setTimeout(resolve, 600))
    
    const results = mockProducts.filter(product =>
      product.title.toLowerCase().includes(query.toLowerCase()) ||
      product.description.toLowerCase().includes(query.toLowerCase())
    )
    
    return {
      data: results,
    }
  },
}

// 购物车API
export const cartAPI = {
  // 获取购物车
  getCart: async () => {
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const cartData = JSON.parse(localStorage.getItem('cart') || '{"items": [], "totalItems": 0, "totalPrice": 0}')
    return {
      data: cartData,
    }
  },

  // 添加商品到购物车
  addItem: async ({ productId, quantity = 1 }) => {
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const product = mockProducts.find(p => p.id === productId)
    if (!product) {
      throw new Error('产品未找到')
    }
    
    const cartData = JSON.parse(localStorage.getItem('cart') || '{"items": [], "totalItems": 0, "totalPrice": 0}')
    const existingItem = cartData.items.find(item => item.product.id === productId)
    
    if (existingItem) {
      existingItem.quantity += quantity
    } else {
      cartData.items.push({
        id: Date.now(),
        product,
        quantity,
      })
    }
    
    cartData.totalItems = cartData.items.reduce((total, item) => total + item.quantity, 0)
    cartData.totalPrice = cartData.items.reduce((total, item) => total + (item.product.price * item.quantity), 0)
    
    localStorage.setItem('cart', JSON.stringify(cartData))
    
    return {
      data: cartData,
    }
  },

  // 更新购物车项目
  updateItem: async (itemId, { quantity }) => {
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const cartData = JSON.parse(localStorage.getItem('cart') || '{"items": [], "totalItems": 0, "totalPrice": 0}')
    const item = cartData.items.find(item => item.id === itemId)
    
    if (item) {
      item.quantity = quantity
      if (quantity <= 0) {
        cartData.items = cartData.items.filter(item => item.id !== itemId)
      }
    }
    
    cartData.totalItems = cartData.items.reduce((total, item) => total + item.quantity, 0)
    cartData.totalPrice = cartData.items.reduce((total, item) => total + (item.product.price * item.quantity), 0)
    
    localStorage.setItem('cart', JSON.stringify(cartData))
    
    return {
      data: cartData,
    }
  },

  // 移除购物车项目
  removeItem: async (itemId) => {
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const cartData = JSON.parse(localStorage.getItem('cart') || '{"items": [], "totalItems": 0, "totalPrice": 0}')
    cartData.items = cartData.items.filter(item => item.id !== itemId)
    
    cartData.totalItems = cartData.items.reduce((total, item) => total + item.quantity, 0)
    cartData.totalPrice = cartData.items.reduce((total, item) => total + (item.product.price * item.quantity), 0)
    
    localStorage.setItem('cart', JSON.stringify(cartData))
    
    return true
  },

  // 清空购物车
  clearCart: async () => {
    await new Promise(resolve => setTimeout(resolve, 500))
    
    localStorage.removeItem('cart')
    return true
  },
}

// 订单API
export const orderAPI = {
  // 创建订单
  createOrder: async (orderData) => {
    await new Promise(resolve => setTimeout(resolve, 1000))
    
    const order = {
      id: Date.now(),
      ...orderData,
      status: 'pending',
      createdAt: new Date().toISOString(),
    }
    
    // 清空购物车
    localStorage.removeItem('cart')
    
    return {
      data: order,
    }
  },

  // 获取订单列表
  getOrders: async () => {
    await new Promise(resolve => setTimeout(resolve, 600))
    
    return {
      data: [
        {
          id: 1,
          status: 'delivered',
          total: 299.99,
          createdAt: '2024-01-15T10:30:00Z',
          items: mockProducts.slice(0, 2),
        },
        {
          id: 2,
          status: 'pending',
          total: 159.99,
          createdAt: '2024-01-20T14:20:00Z',
          items: mockProducts.slice(2, 4),
        },
      ],
    }
  },

  // 获取订单详情
  getOrderById: async (orderId) => {
    await new Promise(resolve => setTimeout(resolve, 500))
    
    return {
      data: {
        id: orderId,
        status: 'delivered',
        total: 299.99,
        createdAt: '2024-01-15T10:30:00Z',
        items: mockProducts.slice(0, 2),
        shipping: {
          address: '北京市朝阳区建国路1号',
          method: '顺丰快递',
          cost: 10,
        },
      },
    }
  },
}

export default api

import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { productAPI } from '../../services/api'

// 获取所有产品
export const fetchProducts = createAsyncThunk(
  'products/fetchProducts',
  async ({ page = 1, category = '', search = '' }, { rejectWithValue }) => {
    try {
      const response = await productAPI.getProducts({ page, category, search })
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || '获取产品失败')
    }
  }
)

// 获取产品详情
export const fetchProductById = createAsyncThunk(
  'products/fetchProductById',
  async (productId, { rejectWithValue }) => {
    try {
      const response = await productAPI.getProductById(productId)
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || '获取产品详情失败')
    }
  }
)

// 获取产品分类
export const fetchCategories = createAsyncThunk(
  'products/fetchCategories',
  async (_, { rejectWithValue }) => {
    try {
      const response = await productAPI.getCategories()
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || '获取分类失败')
    }
  }
)

const initialState = {
  products: [],
  currentProduct: null,
  categories: [],
  isLoading: false,
  error: null,
  pagination: {
    currentPage: 1,
    totalPages: 1,
    totalItems: 0,
    itemsPerPage: 12,
  },
  filters: {
    category: '',
    search: '',
    priceRange: [0, 1000],
    sortBy: 'newest',
  },
}

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setFilters: (state, action) => {
      state.filters = { ...state.filters, ...action.payload }
    },
    clearCurrentProduct: (state) => {
      state.currentProduct = null
    },
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      // 获取产品列表
      .addCase(fetchProducts.pending, (state) => {
        state.isLoading = true
        state.error = null
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.isLoading = false
        state.products = action.payload.products
        state.pagination = action.payload.pagination
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })
      // 获取产品详情
      .addCase(fetchProductById.pending, (state) => {
        state.isLoading = true
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.isLoading = false
        state.currentProduct = action.payload
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })
      // 获取分类
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categories = action.payload
      })
  },
})

export const { setFilters, clearCurrentProduct, clearError } = productSlice.actions
export default productSlice.reducer

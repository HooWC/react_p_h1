import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import { cartAPI } from '../../services/api'

// 获取购物车
export const fetchCart = createAsyncThunk(
  'cart/fetchCart',
  async (_, { rejectWithValue }) => {
    try {
      const response = await cartAPI.getCart()
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || '获取购物车失败')
    }
  }
)

// 添加到购物车
export const addToCart = createAsyncThunk(
  'cart/addToCart',
  async ({ productId, quantity = 1 }, { rejectWithValue }) => {
    try {
      const response = await cartAPI.addItem({ productId, quantity })
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || '添加到购物车失败')
    }
  }
)

// 更新购物车项目数量
export const updateCartItem = createAsyncThunk(
  'cart/updateCartItem',
  async ({ itemId, quantity }, { rejectWithValue }) => {
    try {
      const response = await cartAPI.updateItem(itemId, { quantity })
      return response.data
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || '更新购物车失败')
    }
  }
)

// 从购物车移除项目
export const removeFromCart = createAsyncThunk(
  'cart/removeFromCart',
  async (itemId, { rejectWithValue }) => {
    try {
      await cartAPI.removeItem(itemId)
      return itemId
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || '移除失败')
    }
  }
)

// 清空购物车
export const clearCart = createAsyncThunk(
  'cart/clearCart',
  async (_, { rejectWithValue }) => {
    try {
      await cartAPI.clearCart()
      return true
    } catch (error) {
      return rejectWithValue(error.response?.data?.message || '清空购物车失败')
    }
  }
)

const initialState = {
  items: [],
  totalItems: 0,
  totalPrice: 0,
  isLoading: false,
  error: null,
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // 本地添加到购物车（离线模式）
    addToCartLocal: (state, action) => {
      const { product, quantity = 1 } = action.payload
      const existingItem = state.items.find(item => item.product.id === product.id)
      
      if (existingItem) {
        existingItem.quantity += quantity
      } else {
        state.items.push({
          id: Date.now(),
          product,
          quantity,
        })
      }
      
      // 重新计算总数和总价
      state.totalItems = state.items.reduce((total, item) => total + item.quantity, 0)
      state.totalPrice = state.items.reduce((total, item) => 
        total + (item.product.price * item.quantity), 0
      )
    },
    // 本地更新数量
    updateQuantityLocal: (state, action) => {
      const { itemId, quantity } = action.payload
      const item = state.items.find(item => item.id === itemId)
      
      if (item) {
        item.quantity = quantity
        if (quantity <= 0) {
          state.items = state.items.filter(item => item.id !== itemId)
        }
      }
      
      // 重新计算总数和总价
      state.totalItems = state.items.reduce((total, item) => total + item.quantity, 0)
      state.totalPrice = state.items.reduce((total, item) => 
        total + (item.product.price * item.quantity), 0
      )
    },
    // 本地移除项目
    removeItemLocal: (state, action) => {
      const itemId = action.payload
      state.items = state.items.filter(item => item.id !== itemId)
      
      // 重新计算总数和总价
      state.totalItems = state.items.reduce((total, item) => total + item.quantity, 0)
      state.totalPrice = state.items.reduce((total, item) => 
        total + (item.product.price * item.quantity), 0
      )
    },
    // 清空购物车
    clearCartLocal: (state) => {
      state.items = []
      state.totalItems = 0
      state.totalPrice = 0
    },
    clearError: (state) => {
      state.error = null
    },
  },
  extraReducers: (builder) => {
    builder
      // 获取购物车
      .addCase(fetchCart.pending, (state) => {
        state.isLoading = true
      })
      .addCase(fetchCart.fulfilled, (state, action) => {
        state.isLoading = false
        state.items = action.payload.items
        state.totalItems = action.payload.totalItems
        state.totalPrice = action.payload.totalPrice
      })
      .addCase(fetchCart.rejected, (state, action) => {
        state.isLoading = false
        state.error = action.payload
      })
      // 添加到购物车
      .addCase(addToCart.fulfilled, (state, action) => {
        state.items = action.payload.items
        state.totalItems = action.payload.totalItems
        state.totalPrice = action.payload.totalPrice
      })
      .addCase(addToCart.rejected, (state, action) => {
        state.error = action.payload
      })
      // 更新购物车项目
      .addCase(updateCartItem.fulfilled, (state, action) => {
        state.items = action.payload.items
        state.totalItems = action.payload.totalItems
        state.totalPrice = action.payload.totalPrice
      })
      .addCase(updateCartItem.rejected, (state, action) => {
        state.error = action.payload
      })
      // 移除购物车项目
      .addCase(removeFromCart.fulfilled, (state, action) => {
        const itemId = action.payload
        state.items = state.items.filter(item => item.id !== itemId)
        state.totalItems = state.items.reduce((total, item) => total + item.quantity, 0)
        state.totalPrice = state.items.reduce((total, item) => 
          total + (item.product.price * item.quantity), 0
        )
      })
      .addCase(removeFromCart.rejected, (state, action) => {
        state.error = action.payload
      })
      // 清空购物车
      .addCase(clearCart.fulfilled, (state) => {
        state.items = []
        state.totalItems = 0
        state.totalPrice = 0
      })
      .addCase(clearCart.rejected, (state, action) => {
        state.error = action.payload
      })
  },
})

export const { 
  addToCartLocal, 
  updateQuantityLocal, 
  removeItemLocal, 
  clearCartLocal, 
  clearError 
} = cartSlice.actions

export default cartSlice.reducer

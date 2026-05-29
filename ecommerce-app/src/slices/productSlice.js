import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'

// Mock products for demo
const mockProducts = [
  { id: 1, name: 'Laptop', price: 999, category: 'Electronics', image: '💻' },
  { id: 2, name: 'Phone', price: 599, category: 'Electronics', image: '📱' },
  { id: 3, name: 'Headphones', price: 199, category: 'Electronics', image: '🎧' },
  { id: 4, name: 'Watch', price: 299, category: 'Accessories', image: '⌚' },
  { id: 5, name: 'Tablet', price: 449, category: 'Electronics', image: '📱' },
  { id: 6, name: 'Camera', price: 799, category: 'Electronics', image: '📷' },
]

export const fetchProducts = createAsyncThunk('products/fetchProducts', async () => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000))
  return mockProducts
})

const initialState = {
  items: [],
  status: 'idle',
  error: null,
  filter: 'all',
}

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setFilter: (state, action) => {
      state.filter = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.items = action.payload
        state.status = 'success'
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.error = action.error.message
        state.status = 'failed'
      })
  },
})

export const { setFilter } = productSlice.actions
export default productSlice.reducer

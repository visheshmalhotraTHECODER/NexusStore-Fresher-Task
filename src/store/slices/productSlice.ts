import { createSlice, createAsyncThunk, PayloadAction } from '@reduxjs/toolkit';
import apiClient from '../../api/client';
import { Product, ProductsResponse } from '../../types/product';

interface ProductState {
  items: Product[];
  loading: boolean;
  error: string | null;
  page: number;
  hasMore: boolean;
  searchQuery: string;
}

const initialState: ProductState = {
  items: [],
  loading: false,
  error: null,
  page: 0,
  hasMore: true,
  searchQuery: '',
};

export const fetchProducts = createAsyncThunk(
  'products/fetch',
  async ({ page, query = '' }: { page: number; query?: string }, { rejectWithValue }) => {
    try {
      const limit = 20;
      const skip = page * limit;
      const endpoint = query ? `/products/search?q=${query}&limit=${limit}&skip=${skip}` : `/products?limit=${limit}&skip=${skip}`;
      const response = await apiClient.get<ProductsResponse>(endpoint);
      return { products: response.data.products, total: response.data.total, page, query };
    } catch (error: any) {
      return rejectWithValue(error.message || 'Failed to fetch products');
    }
  }
);

const productSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
      state.page = 0; // Reset pagination on new search
      state.items = []; // Clear current items
      state.hasMore = true;
    },
    resetProducts(state) {
      state.items = [];
      state.page = 0;
      state.hasMore = true;
      state.searchQuery = '';
      state.error = null;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        
        // If it's page 0, replace items (useful for search/refresh). Else, append.
        if (action.payload.page === 0) {
          state.items = action.payload.products;
        } else {
          state.items = [...state.items, ...action.payload.products];
        }
        
        state.page = action.payload.page;
        state.hasMore = state.items.length < action.payload.total;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export const { setSearchQuery, resetProducts } = productSlice.actions;
export default productSlice.reducer;

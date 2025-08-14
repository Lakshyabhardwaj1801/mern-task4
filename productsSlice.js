import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5000/api' });

export const fetchProducts = createAsyncThunk('products/fetch', async ({page,limit,search}) => {
  const res = await API.get(`/products?page=${page}&limit=${limit}${search?('&search='+encodeURIComponent(search)):''}`);
  return res.data;
});

export const createProduct = createAsyncThunk('products/create', async (payload) => {
  const { data } = await API.post('/products', payload);
  return data;
});

const productsSlice = createSlice({
  name: 'products',
  initialState: { items: [], status: 'idle', pagination: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state)=>{ state.status='loading'; })
      .addCase(fetchProducts.fulfilled, (state, action)=>{ state.status='succeeded'; state.items = action.payload.data; state.pagination = action.payload.pagination; })
      .addCase(createProduct.fulfilled, (state, action)=>{ state.items.unshift(action.payload); });
  }
});

export default productsSlice.reducer;

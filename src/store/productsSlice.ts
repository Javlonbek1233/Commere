/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Product, Review } from '../types';
import { MOCK_PRODUCTS } from '../data';

interface ProductsState {
  items: Product[];
  searchQuery: string;
  selectedCategory: string;
  priceRange: { min: number; max: number };
  sortBy: string;
}

const initialState: ProductsState = {
  items: MOCK_PRODUCTS,
  searchQuery: '',
  selectedCategory: 'all',
  priceRange: { min: 0, max: 3000 },
  sortBy: 'featured',
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    setSelectedCategory: (state, action: PayloadAction<string>) => {
      state.selectedCategory = action.payload;
    },
    setPriceRange: (state, action: PayloadAction<{ min: number; max: number }>) => {
      state.priceRange = action.payload;
    },
    setSortBy: (state, action: PayloadAction<string>) => {
      state.sortBy = action.payload;
    },
    resetFilters: (state) => {
      state.searchQuery = '';
      state.selectedCategory = 'all';
      state.priceRange = { min: 0, max: 3000 };
      state.sortBy = 'featured';
    },
    addReview: (state, action: PayloadAction<{ productId: string; review: Omit<Review, 'id' | 'date'> }>) => {
      const { productId, review } = action.payload;
      const product = state.items.find((item) => item.id === productId);

      if (product) {
        const newReview: Review = {
          ...review,
          id: `rev-${Date.now()}`,
          date: new Date().toISOString().split('T')[0],
        };

        // Prepend new review
        product.reviews.unshift(newReview);
        // Recalculate average rating & reviewsCount
        product.reviewsCount = product.reviews.length;
        const totalRating = product.reviews.reduce((acc, rev) => acc + rev.rating, 0);
        product.rating = parseFloat((totalRating / product.reviews.length).toFixed(1));
      }
    },
    decrementStock: (state, action: PayloadAction<{ productId: string; quantity: number }>) => {
      const { productId, quantity } = action.payload;
      const product = state.items.find((item) => item.id === productId);
      if (product) {
        product.stock = Math.max(0, product.stock - quantity);
      }
    }
  },
});

export const {
  setSearchQuery,
  setSelectedCategory,
  setPriceRange,
  setSortBy,
  resetFilters,
  addReview,
  decrementStock,
} = productsSlice.actions;
export default productsSlice.reducer;

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { UserProfile, Order } from '../types';

interface AuthState {
  user: UserProfile | null;
  isLoggedIn: boolean;
  orders: Order[];
}

// Beautiful initial orders so the dashboard lists robust purchase stats out-of-the-box
const initialOrders: Order[] = [
  {
    id: 'ORD-98442',
    date: '2026-05-12',
    items: [
      {
        productId: 'prod-macbook',
        name: 'AeroBook Pro 16"',
        price: 2499,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?auto=format&fit=crop&w=100&q=80'
      },
      {
        productId: 'prod-max-headphones',
        name: 'AeroSound Max Studio',
        price: 549,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=100&q=80'
      }
    ],
    total: 3048,
    status: 'Delivered',
    shippingAddress: {
      fullName: 'Jane Doe',
      street: '1 Infinite Loop, Suite 100',
      city: 'Cupertino',
      state: 'CA',
      zipCode: '95014',
      country: 'United States'
    },
    paymentMethod: {
      cardType: 'Visa',
      lastFour: '4242'
    }
  },
  {
    id: 'ORD-54211',
    date: '2026-05-20',
    items: [
      {
        productId: 'prod-watch-ultra',
        name: 'AeroWatch Ultra X',
        price: 799,
        quantity: 1,
        image: 'https://images.unsplash.com/photo-1542496658-e33a6d0d50f6?auto=format&fit=crop&w=100&q=80'
      }
    ],
    total: 699, // discounted flash sale price
    status: 'Shipped',
    shippingAddress: {
      fullName: 'Jane Doe',
      street: '1 Infinite Loop, Suite 100',
      city: 'Cupertino',
      state: 'CA',
      zipCode: '95014',
      country: 'United States'
    },
    paymentMethod: {
      cardType: 'Apple Pay',
      lastFour: '9812'
    }
  }
];

const initialUser: UserProfile = {
  name: 'Jane Doe',
  email: 'jane.doe@icloud.com',
  phone: '+1 (408) 555-0199',
  avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
  memberSince: 'July 2024',
  shippingAddress: {
    fullName: 'Jane Doe',
    street: '1 Infinite Loop, Suite 100',
    city: 'Cupertino',
    state: 'CA',
    zipCode: '95014',
    country: 'United States'
  }
};

const initialState: AuthState = {
  user: initialUser,
  isLoggedIn: true,
  orders: initialOrders,
};

const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    login: (state, action: PayloadAction<{ email: string; name?: string }>) => {
      const { email, name } = action.payload;
      state.isLoggedIn = true;
      state.user = {
        name: name || email.split('@')[0].toUpperCase(),
        email: email,
        phone: '+1 (408) 555-0000',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
        memberSince: 'May 2026',
        shippingAddress: {
          fullName: name || 'Valued Customer',
          street: '100 Sand Hill Road',
          city: 'Menlo Park',
          state: 'CA',
          zipCode: '94025',
          country: 'United States'
        }
      };
    },
    register: (state, action: PayloadAction<{ email: string; name: string }>) => {
      const { email, name } = action.payload;
      state.isLoggedIn = true;
      state.user = {
        name: name,
        email: email,
        phone: '+1 (408) 555-0000',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
        memberSince: 'May 2026',
        shippingAddress: {
          fullName: name,
          street: '',
          city: '',
          state: '',
          zipCode: '',
          country: ''
        }
      };
      state.orders = [];
    },
    logout: (state) => {
      state.user = null;
      state.isLoggedIn = false;
      state.orders = [];
    },
    updateProfile: (state, action: PayloadAction<Partial<UserProfile>>) => {
      if (state.user) {
        state.user = {
          ...state.user,
          ...action.payload,
          shippingAddress: {
            ...state.user.shippingAddress,
            ...(action.payload.shippingAddress || {})
          }
        };
      }
    },
    addOrder: (state, action: PayloadAction<Order>) => {
      state.orders.unshift(action.payload);
    }
  }
});

export const { login, register, logout, updateProfile, addOrder } = authSlice.actions;
export default authSlice.reducer;

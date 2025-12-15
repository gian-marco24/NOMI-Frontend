import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { Product } from '../Types/Products';

export interface CartItem extends Omit<Product, 'createdAt' | 'updatedAt'> {
  quantity: number;
  createdAt?: string | null;
  updatedAt?: string | null;
}

interface CartState {
  items: CartItem[];
}

const initialState: CartState = {
  items: [],
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart: (state, action: PayloadAction<Product>) => {
      const { createdAt, updatedAt, ...rest } = action.payload;

      // Helper logic for conversion without external function dependency for now
      const convertDate = (date: string | Date | { toDate: () => Date } | null | undefined): string | null => {
        if (!date) return null;
        if (typeof date === 'string') return date;
        if (date instanceof Date) return date.toISOString();
        // Firestore Timestamp has toDate()
        if ('toDate' in date && typeof date.toDate === 'function') {
          return date.toDate().toISOString();
        }
        return null;
      };

      const existingItem = state.items.find(item => item.id === rest.id);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        state.items.push({
          ...rest,
          quantity: 1,
          createdAt: convertDate(createdAt),
          updatedAt: convertDate(updatedAt),
        });
      }
    },
    removeFromCart: (state, action: PayloadAction<string>) => {
      const existingItem = state.items.find(item => item.id === action.payload);
      if (existingItem) {
        if (existingItem.quantity > 1) {
          existingItem.quantity -= 1;
        } else {
          state.items = state.items.filter(item => item.id !== action.payload);
        }
      }
    },
    removeItem: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
    clearCart: (state) => {
      state.items = [];
    },
  },
});

export const { addToCart, removeFromCart, removeItem, clearCart } = cartSlice.actions;
export default cartSlice.reducer;

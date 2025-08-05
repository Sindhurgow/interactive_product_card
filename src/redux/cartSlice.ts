import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface CartState {
  items: Record<number, number>;
}

const initialState: CartState = {
  items: {},
};

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    addToCart(state, action: PayloadAction<number>) {
      const id = action.payload;
      state.items[id] = (state.items[id] || 0) + 1;
    },
    increment(state, action: PayloadAction<number>) {
      state.items[action.payload]++;
    },
    decrement(state, action: PayloadAction<number>) {
      if (state.items[action.payload] > 1) state.items[action.payload]--;
    },
  },
});

export const { addToCart, increment, decrement } = cartSlice.actions;
export default cartSlice.reducer;

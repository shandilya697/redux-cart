import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: [
    { id: 1, name: "Smartphone", price: 299.99, quantity: 1 },
    { id: 2, name: "Tablet", price: 449.99, quantity: 2 },
    { id: 3, name: "Smartwatch", price: 199.99, quantity: 1 },
  ],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    removeFromCart: (state, action) => {
      state.items = state.items.filter(item => item.id !== action.payload);
    },
    updateQuantity: (state, action) => {
      const { id, quantity } = action.payload;
      const item = state.items.find(item => item.id === id);
      if (item) item.quantity = quantity;
    },
  },
});

export const { removeFromCart, updateQuantity } = cartSlice.actions;
export default cartSlice.reducer;
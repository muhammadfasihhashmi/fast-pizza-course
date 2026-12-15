import { createSlice } from "@reduxjs/toolkit";
import type { RootState } from "../store";

export interface CartPizza {
  pizzaId: number;
  name: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
  ingredients: string[];
  soldOut: boolean;
}
interface Cart {
  cart: CartPizza[];
}

const initialState: Cart = {
  cart: [],
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, actions) => {
      state.cart.push(actions.payload);
    },
    removeFromCart: (state, actions) => {
      state.cart = state.cart.filter(
        (item) => item.pizzaId !== actions.payload,
      );
    },
    incrementQuantity: (state, actions) => {
      const item = state.cart.find((item) => item.pizzaId === actions.payload);
      if (item) {
        item.quantity++;
        item.totalPrice = item.quantity * item.unitPrice;
      }
    },
    decrementQuantity: (state, actions) => {
      const item = state.cart.find((item) => item.pizzaId === actions.payload);
      if (item && item.quantity > 1) {
        item.quantity--;
        item.totalPrice = item.quantity * item.unitPrice;
      }
    },
    clearCart: (state) => {
      state.cart = [];
    },
  },
});

export const {
  addToCart,
  removeFromCart,
  incrementQuantity,
  decrementQuantity,
  clearCart,
} = cartSlice.actions;
export const cartReducer = cartSlice.reducer;

export const getQuantityById = (id: number) => (state: RootState) =>
  state.cart.cart.find((item) => item.pizzaId === id)?.quantity ?? 0;

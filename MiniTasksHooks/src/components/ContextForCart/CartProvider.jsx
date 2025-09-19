import React, { useReducer } from "react";
import { CartContext } from "./CartContext";

const initialState = {
  cart: [],
};

const reducer = (state, action) => {
  switch (action.type) {
    case "ADD":
      return { cart: [...state.cart, action.payload] };
    case "REMOVE":
      return { cart: state.cart.filter((item) => item.id !== action.payload) };
    case "CLEAR":
      return { cart: [] };
    default:
      return state;
  }
};

const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <CartContext.Provider value={{ cart: state.cart, dispatch }}>
      {children}
    </CartContext.Provider>
  );
};

export default CartProvider;

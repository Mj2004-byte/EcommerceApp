import React, {createContext, useContext} from 'react';

export const CartContext = createContext({
  cartItems: [],
  addToCart: () => {},
  removeFromCart: () => {},
  increaseCartItemQuantity: () => {},
  decreaseCartItemQuantity: () => {},
  clearCart: () => {},
});

export const useCart = () => useContext(CartContext);

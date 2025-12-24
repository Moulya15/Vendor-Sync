import React, { createContext, useContext, useReducer } from 'react';

const initialState = {
  items: [],
  totalAmount: 0,
  totalItems: 0,
  vendor: null,
  error: null
};

const CART_ACTIONS = {
  ADD_ITEM: 'ADD_ITEM',
  REMOVE_ITEM: 'REMOVE_ITEM',
  UPDATE_QUANTITY: 'UPDATE_QUANTITY',
  CLEAR_CART: 'CLEAR_CART',
  SET_VENDOR: 'SET_VENDOR',
  SET_ERROR: 'SET_ERROR',
  CLEAR_ERROR: 'CLEAR_ERROR'
};

const cartReducer = (state, action) => {
  switch (action.type) {
    case CART_ACTIONS.ADD_ITEM: {
      const { product, quantity = 1 } = action.payload;
      if (state.vendor && state.vendor._id !== product.vendor._id) {
        return { ...state, error: 'You can only order from one vendor at a time. Clear your cart to order from a different vendor.' };
      }
      // Check if item already exists
      const existingItemIndex = state.items.findIndex(item => item.product._id === product._id);
      let updatedItems;
      if (existingItemIndex >= 0) {
        // Update existing item
        updatedItems = [...state.items];
        const newQuantity = updatedItems[existingItemIndex].quantity + quantity;
        if (newQuantity > product.stock) {
          return { ...state, error: `Cannot add more items. Only ${product.stock} items available in stock.` };
        }
        updatedItems[existingItemIndex] = {
          ...updatedItems[existingItemIndex],
          quantity: newQuantity,
          subtotal: updatedItems[existingItemIndex].price * newQuantity
        };
      } else {
        // Add new item
        if (quantity > product.stock) {
          return { ...state, error: `Cannot add items. Only ${product.stock} items available in stock.` };
        }
        updatedItems = [
          ...state.items,
          { product, quantity, price: product.price, subtotal: product.price * quantity }
        ];
      }
      const totalAmount = updatedItems.reduce((sum, item) => sum + item.subtotal, 0);
      const totalItems = updatedItems.reduce((sum, item) => sum + item.quantity, 0);
      return {
        ...state,
        items: updatedItems,
        totalAmount,
        totalItems,
        vendor: state.vendor || product.vendor,
        error: null
      };
    }
    case CART_ACTIONS.REMOVE_ITEM: {
      const productId = action.payload;
      const updatedItems = state.items.filter(item => item.product._id !== productId);
      const totalAmount = updatedItems.reduce((sum, item) => sum + item.subtotal, 0);
      const totalItems = updatedItems.reduce((sum, item) => sum + item.quantity, 0);
      return {
        ...state,
        items: updatedItems,
        totalAmount,
        totalItems,
        vendor: updatedItems.length === 0 ? null : state.vendor,
        error: null
      };
    }
    case CART_ACTIONS.UPDATE_QUANTITY: {
      const { productId, quantity } = action.payload;
      if (quantity <= 0) {
        return cartReducer(state, { type: CART_ACTIONS.REMOVE_ITEM, payload: productId });
      }
      const updatedItems = state.items.map(item => {
        if (item.product._id === productId) {
          if (quantity > item.product.stock) return item;
          return { ...item, quantity, subtotal: item.price * quantity };
        }
        return item;
      });
      const totalAmount = updatedItems.reduce((sum, item) => sum + item.subtotal, 0);
      const totalItems = updatedItems.reduce((sum, item) => sum + item.quantity, 0);
      return { ...state, items: updatedItems, totalAmount, totalItems, error: null };
    }
    case CART_ACTIONS.CLEAR_CART:
      return initialState;
    case CART_ACTIONS.SET_VENDOR:
      return { ...state, vendor: action.payload };
    case CART_ACTIONS.SET_ERROR:
      return { ...state, error: action.payload };
    case CART_ACTIONS.CLEAR_ERROR:
      return { ...state, error: null };
    default:
      return state;
  }
};

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const addItem = (product, quantity = 1) => {
    dispatch({ type: CART_ACTIONS.ADD_ITEM, payload: { product, quantity } });
  };

  const removeItem = (productId) => {
    dispatch({ type: CART_ACTIONS.REMOVE_ITEM, payload: productId });
  };

  const updateQuantity = (productId, quantity) => {
    dispatch({ type: CART_ACTIONS.UPDATE_QUANTITY, payload: { productId, quantity } });
  };

  const clearCart = () => {
    dispatch({ type: CART_ACTIONS.CLEAR_CART });
  };

  const getItem = (productId) => state.items.find(item => item.product._id === productId);

  const isInCart = (productId) => state.items.some(item => item.product._id === productId);

  const getCartSummary = () => ({
    itemCount: state.totalItems,
    totalAmount: state.totalAmount,
    vendor: state.vendor
  });

  const clearError = () => {
    dispatch({ type: CART_ACTIONS.CLEAR_ERROR });
  };

  return (
    <CartContext.Provider value={{
      ...state,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      getItem,
      isInCart,
      getCartSummary,
      clearError
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};

export default CartContext;

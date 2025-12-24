import React, { createContext, useContext, useReducer } from 'react';
import { productAPI } from '../api/productApi';

// Initial state
const initialState = {
  products: [],
  vendors: [],
  categories: ['pharmacy', 'grocery', 'restaurant', 'electronics', 'clothing', 'other'],
  isLoading: false,
  error: null,
  filters: {
    category: 'all',
    search: '',
    priceRange: [0, 10000],
    availability: 'all'
  },
  pagination: {
    current: 1,
    pages: 1,
    total: 0,
    limit: 20
  }
};

// Action types
const PRODUCT_ACTIONS = {
  SET_LOADING: 'SET_LOADING',
  SET_PRODUCTS: 'SET_PRODUCTS',
  SET_VENDORS: 'SET_VENDORS',
  ADD_PRODUCT: 'ADD_PRODUCT',
  UPDATE_PRODUCT: 'UPDATE_PRODUCT',
  REMOVE_PRODUCT: 'REMOVE_PRODUCT',
  SET_FILTERS: 'SET_FILTERS',
  SET_PAGINATION: 'SET_PAGINATION',
  SET_ERROR: 'SET_ERROR',
  CLEAR_ERROR: 'CLEAR_ERROR'
};

// Reducer
const productReducer = (state, action) => {
  switch (action.type) {
    case PRODUCT_ACTIONS.SET_LOADING:
      return { ...state, isLoading: action.payload };
    case PRODUCT_ACTIONS.SET_PRODUCTS:
      return { ...state, products: action.payload, isLoading: false, error: null };
    case PRODUCT_ACTIONS.SET_VENDORS:
      return { ...state, vendors: action.payload, error: null };
    case PRODUCT_ACTIONS.ADD_PRODUCT:
      return { ...state, products: [...state.products, action.payload], error: null };
    case PRODUCT_ACTIONS.UPDATE_PRODUCT:
      return {
        ...state,
        products: state.products.map(product =>
          product._id === action.payload._id ? action.payload : product
        ),
        error: null
      };
    case PRODUCT_ACTIONS.REMOVE_PRODUCT:
      return { ...state, products: state.products.filter(product => product._id !== action.payload), error: null };
    case PRODUCT_ACTIONS.SET_FILTERS:
      return { ...state, filters: { ...state.filters, ...action.payload } };
    case PRODUCT_ACTIONS.SET_PAGINATION:
      return { ...state, pagination: { ...state.pagination, ...action.payload } };
    case PRODUCT_ACTIONS.SET_ERROR:
      return { ...state, error: action.payload, isLoading: false };
    case PRODUCT_ACTIONS.CLEAR_ERROR:
      return { ...state, error: null };
    default:
      return state;
  }
};

// Create context
const ProductContext = createContext();

// Provider component
export const ProductProvider = ({ children }) => {
  const [state, dispatch] = useReducer(productReducer, initialState);

  // Fetch vendors
  const fetchVendors = async (filters = {}) => {
    try {
      dispatch({ type: PRODUCT_ACTIONS.SET_LOADING, payload: true });
      const response = await productAPI.getVendors(filters);
      const { vendors, pagination } = response.data;
      dispatch({ type: PRODUCT_ACTIONS.SET_VENDORS, payload: vendors });
      if (pagination) dispatch({ type: PRODUCT_ACTIONS.SET_PAGINATION, payload: pagination });
    } catch (error) {
      dispatch({
        type: PRODUCT_ACTIONS.SET_ERROR,
        payload: error.response?.data?.message || 'Failed to fetch vendors'
      });
    }
  };

  // Fetch vendor products
  const fetchVendorProducts = async (vendorId, filters = {}) => {
    try {
      dispatch({ type: PRODUCT_ACTIONS.SET_LOADING, payload: true });
      const response = await productAPI.getVendorProducts(vendorId, filters);
      const { products, pagination } = response.data;
      dispatch({ type: PRODUCT_ACTIONS.SET_PRODUCTS, payload: products });
      if (pagination) dispatch({ type: PRODUCT_ACTIONS.SET_PAGINATION, payload: pagination });
    } catch (error) {
      dispatch({
        type: PRODUCT_ACTIONS.SET_ERROR,
        payload: error.response?.data?.message || 'Failed to fetch products'
      });
    }
  };

  // Search products across all vendors
  const searchProducts = async (searchTerm, filters = {}) => {
    try {
      dispatch({ type: PRODUCT_ACTIONS.SET_LOADING, payload: true });
      const response = await productAPI.searchProducts(searchTerm, filters);
      const { products, pagination } = response.data;
      dispatch({ type: PRODUCT_ACTIONS.SET_PRODUCTS, payload: products });
      if (pagination) dispatch({ type: PRODUCT_ACTIONS.SET_PAGINATION, payload: pagination });
    } catch (error) {
      dispatch({
        type: PRODUCT_ACTIONS.SET_ERROR,
        payload: error.response?.data?.message || 'Failed to search products'
      });
    }
  };

  // Update filters
  const updateFilters = (newFilters) => {
    dispatch({ type: PRODUCT_ACTIONS.SET_FILTERS, payload: newFilters });
  };

  // Clear filters
  const clearFilters = () => {
    dispatch({
      type: PRODUCT_ACTIONS.SET_FILTERS,
      payload: { category: 'all', search: '', priceRange: [0, 10000], availability: 'all' }
    });
  };

  // Utility getters
  const getProductById = (productId) => (
    state.products.find(product => product._id === productId)
  );

  const getProductsByCategory = (category) => (
    category === 'all'
      ? state.products
      : state.products.filter(product => product.category === category)
  );

  const getAvailableProducts = () => (
    state.products.filter(
      product => product.stock > 0 && product.isActive &&
        (!product.expiryDate || new Date(product.expiryDate) > new Date())
    )
  );

  const clearError = () => dispatch({ type: PRODUCT_ACTIONS.CLEAR_ERROR });

  return (
    <ProductContext.Provider value={{
      ...state,
      fetchVendors,
      fetchVendorProducts,
      searchProducts,
      updateFilters,
      clearFilters,
      getProductById,
      getProductsByCategory,
      getAvailableProducts,
      clearError
    }}>
      {children}
    </ProductContext.Provider>
  );
};

// Hook to use product context
export const useProduct = () => {
  const context = useContext(ProductContext);
  if (!context) throw new Error('useProduct must be used within a ProductProvider');
  return context;
};

export default ProductContext;

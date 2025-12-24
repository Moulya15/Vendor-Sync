import React, { createContext, useContext, useReducer } from 'react';
import { vendorAPI } from '../api/vendorApi';

// Initial state
const initialState = {
  products: [],
  orders: [],
  dashboardData: {
    recentOrders: [],
    orderStats: [],
    productCount: 0,
    lowStockProducts: [],
    revenue: { totalRevenue: 0, orderCount: 0 }
  },
  isLoading: false,
  error: null,
  pagination: {
    current: 1,
    pages: 1,
    total: 0,
    limit: 20
  }
};

// Action types
const VENDOR_ACTIONS = {
  SET_LOADING: 'SET_LOADING',
  SET_PRODUCTS: 'SET_PRODUCTS',
  SET_ORDERS: 'SET_ORDERS',
  SET_DASHBOARD_DATA: 'SET_DASHBOARD_DATA',
  ADD_PRODUCT: 'ADD_PRODUCT',
  UPDATE_PRODUCT: 'UPDATE_PRODUCT',
  REMOVE_PRODUCT: 'REMOVE_PRODUCT',
  UPDATE_ORDER_STATUS: 'UPDATE_ORDER_STATUS',
  SET_PAGINATION: 'SET_PAGINATION',
  SET_ERROR: 'SET_ERROR',
  CLEAR_ERROR: 'CLEAR_ERROR'
};

// Reducer
const vendorReducer = (state, action) => {
  switch (action.type) {
    case VENDOR_ACTIONS.SET_LOADING:
      return { ...state, isLoading: action.payload };
    case VENDOR_ACTIONS.SET_PRODUCTS:
      return { ...state, products: action.payload, isLoading: false, error: null };
    case VENDOR_ACTIONS.SET_ORDERS:
      return { ...state, orders: action.payload, isLoading: false, error: null };
    case VENDOR_ACTIONS.SET_DASHBOARD_DATA:
      return { ...state, dashboardData: action.payload, isLoading: false, error: null };
    case VENDOR_ACTIONS.ADD_PRODUCT:
      return { ...state, products: [...state.products, action.payload], error: null };
    case VENDOR_ACTIONS.UPDATE_PRODUCT:
      return {
        ...state,
        products: state.products.map(product =>
          product._id === action.payload._id ? action.payload : product
        ),
        error: null
      };
    case VENDOR_ACTIONS.REMOVE_PRODUCT:
      return { ...state, products: state.products.filter(product => product._id !== action.payload), error: null };
    case VENDOR_ACTIONS.UPDATE_ORDER_STATUS:
      return {
        ...state,
        orders: state.orders.map(order =>
          order._id === action.payload.orderId
            ? { ...order, status: action.payload.status }
            : order
        ),
        error: null
      };
    case VENDOR_ACTIONS.SET_PAGINATION:
      return { ...state, pagination: { ...state.pagination, ...action.payload } };
    case VENDOR_ACTIONS.SET_ERROR:
      return { ...state, error: action.payload, isLoading: false };
    case VENDOR_ACTIONS.CLEAR_ERROR:
      return { ...state, error: null };
    default:
      return state;
  }
};

// Create context
const VendorContext = createContext();

// Provider component
export const VendorProvider = ({ children }) => {
  const [state, dispatch] = useReducer(vendorReducer, initialState);

  // Fetch dashboard data
  const fetchDashboardData = async () => {
    try {
      dispatch({ type: VENDOR_ACTIONS.SET_LOADING, payload: true });
      const response = await vendorAPI.getDashboard();
      dispatch({ type: VENDOR_ACTIONS.SET_DASHBOARD_DATA, payload: response.data });
    } catch (error) {
      dispatch({
        type: VENDOR_ACTIONS.SET_ERROR,
        payload: error.response?.data?.message || 'Failed to fetch dashboard data'
      });
    }
  };

  // Fetch vendor products
  const fetchProducts = async (filters = {}) => {
    try {
      dispatch({ type: VENDOR_ACTIONS.SET_LOADING, payload: true });
      const response = await vendorAPI.getProducts(filters);
      const { products, pagination } = response.data;
      dispatch({ type: VENDOR_ACTIONS.SET_PRODUCTS, payload: products });
      if (pagination) dispatch({ type: VENDOR_ACTIONS.SET_PAGINATION, payload: pagination });
    } catch (error) {
      dispatch({
        type: VENDOR_ACTIONS.SET_ERROR,
        payload: error.response?.data?.message || 'Failed to fetch products'
      });
    }
  };

  // Add new product
  const addProduct = async (productData, images) => {
    try {
      const response = await vendorAPI.addProduct(productData, images);
      const product = response.data.product;
      dispatch({ type: VENDOR_ACTIONS.ADD_PRODUCT, payload: product });
      return { success: true, product };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to add product';
      dispatch({ type: VENDOR_ACTIONS.SET_ERROR, payload: errorMessage });
      return { success: false, error: errorMessage };
    }
  };

  // Update product
  const updateProduct = async (productId, productData, images) => {
    try {
      const response = await vendorAPI.updateProduct(productId, productData, images);
      const product = response.data.product;
      dispatch({ type: VENDOR_ACTIONS.UPDATE_PRODUCT, payload: product });
      return { success: true, product };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to update product';
      dispatch({ type: VENDOR_ACTIONS.SET_ERROR, payload: errorMessage });
      return { success: false, error: errorMessage };
    }
  };

  // Delete product
  const deleteProduct = async (productId) => {
    try {
      await vendorAPI.deleteProduct(productId);
      dispatch({ type: VENDOR_ACTIONS.REMOVE_PRODUCT, payload: productId });
      return { success: true };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to delete product';
      dispatch({ type: VENDOR_ACTIONS.SET_ERROR, payload: errorMessage });
      return { success: false, error: errorMessage };
    }
  };

  // Fetch vendor orders
  const fetchOrders = async (filters = {}) => {
    try {
      dispatch({ type: VENDOR_ACTIONS.SET_LOADING, payload: true });
      const response = await vendorAPI.getOrders(filters);
      const { orders, pagination } = response.data;
      dispatch({ type: VENDOR_ACTIONS.SET_ORDERS, payload: orders });
      if (pagination) dispatch({ type: VENDOR_ACTIONS.SET_PAGINATION, payload: pagination });
    } catch (error) {
      dispatch({
        type: VENDOR_ACTIONS.SET_ERROR,
        payload: error.response?.data?.message || 'Failed to fetch orders'
      });
    }
  };

  // Update order status
  const updateOrderStatus = async (orderId, status, notes) => {
    try {
      await vendorAPI.updateOrderStatus(orderId, status, notes);
      dispatch({
        type: VENDOR_ACTIONS.UPDATE_ORDER_STATUS,
        payload: { orderId, status }
      });
      return { success: true };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to update order status';
      dispatch({ type: VENDOR_ACTIONS.SET_ERROR, payload: errorMessage });
      return { success: false, error: errorMessage };
    }
  };

  // Verify document
  const verifyDocument = async (orderId, documentId, verified, notes) => {
    try {
      await vendorAPI.verifyDocument(orderId, documentId, verified, notes);
      return { success: true };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to verify document';
      dispatch({ type: VENDOR_ACTIONS.SET_ERROR, payload: errorMessage });
      return { success: false, error: errorMessage };
    }
  };

  // Helpers
  const getProductById = (productId) =>
    state.products.find(product => product._id === productId);

  const getLowStockProducts = () =>
    state.products.filter(product => product.stock <= 10 && product.isActive);

  const getExpiredProducts = () => {
    const now = new Date();
    return state.products.filter(
      product => product.expiryDate && new Date(product.expiryDate) < now
    );
  };

  const clearError = () => {
    dispatch({ type: VENDOR_ACTIONS.CLEAR_ERROR });
  };

  return (
    <VendorContext.Provider
      value={{
        ...state,
        fetchDashboardData,
        fetchProducts,
        addProduct,
        updateProduct,
        deleteProduct,
        fetchOrders,
        updateOrderStatus,
        verifyDocument,
        getProductById,
        getLowStockProducts,
        getExpiredProducts,
        clearError
      }}
    >
      {children}
    </VendorContext.Provider>
  );
};

// Hook to use vendor context
export const useVendor = () => {
  const context = useContext(VendorContext);
  if (!context) throw new Error('useVendor must be used within a VendorProvider');
  return context;
};

export default VendorContext;

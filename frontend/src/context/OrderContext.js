import React, { createContext, useContext, useReducer } from 'react';
import { orderAPI } from '../api/orderApi';

const initialState = {
  orders: [],
  currentOrder: null,
  statistics: {
    total: 0,
    pending: 0,
    preparing: 0,
    ready: 0,
    picked_up: 0,
    cancelled: 0
  },
  isLoading: false,
  error: null,
  pagination: {
    current: 1,
    pages: 1,
    total: 0,
    limit: 10
  }
};

const ORDER_ACTIONS = {
  SET_LOADING: 'SET_LOADING',
  SET_ORDERS: 'SET_ORDERS',
  SET_CURRENT_ORDER: 'SET_CURRENT_ORDER',
  ADD_ORDER: 'ADD_ORDER',
  UPDATE_ORDER_STATUS: 'UPDATE_ORDER_STATUS',
  CANCEL_ORDER: 'CANCEL_ORDER',
  SET_STATISTICS: 'SET_STATISTICS',
  SET_PAGINATION: 'SET_PAGINATION',
  SET_ERROR: 'SET_ERROR',
  CLEAR_ERROR: 'CLEAR_ERROR'
};

const orderReducer = (state, action) => {
  switch (action.type) {
    case ORDER_ACTIONS.SET_LOADING:
      return { ...state, isLoading: action.payload };
    case ORDER_ACTIONS.SET_ORDERS:
      return { ...state, orders: action.payload, isLoading: false, error: null };
    case ORDER_ACTIONS.SET_CURRENT_ORDER:
      return { ...state, currentOrder: action.payload, error: null };
    case ORDER_ACTIONS.ADD_ORDER:
      return { ...state, orders: [action.payload, ...state.orders], error: null };
    case ORDER_ACTIONS.UPDATE_ORDER_STATUS: {
      const { orderId, status, updatedOrder } = action.payload;
      return {
        ...state,
        orders: state.orders.map(order =>
          order._id === orderId ? (updatedOrder || { ...order, status }) : order
        ),
        currentOrder: state.currentOrder && state.currentOrder._id === orderId
          ? (updatedOrder || { ...state.currentOrder, status })
          : state.currentOrder,
        error: null
      };
    }
    case ORDER_ACTIONS.CANCEL_ORDER:
      return {
        ...state,
        orders: state.orders.map(order =>
          order._id === action.payload.orderId
            ? { ...order, status: 'cancelled', cancelledAt: new Date().toISOString() }
            : order
        ),
        currentOrder: state.currentOrder && state.currentOrder._id === action.payload.orderId
          ? { ...state.currentOrder, status: 'cancelled', cancelledAt: new Date().toISOString() }
          : state.currentOrder,
        error: null
      };
    case ORDER_ACTIONS.SET_STATISTICS:
      return { ...state, statistics: action.payload, error: null };
    case ORDER_ACTIONS.SET_PAGINATION:
      return { ...state, pagination: { ...state.pagination, ...action.payload } };
    case ORDER_ACTIONS.SET_ERROR:
      return { ...state, error: action.payload, isLoading: false };
    case ORDER_ACTIONS.CLEAR_ERROR:
      return { ...state, error: null };
    default:
      return state;
  }
};

const OrderContext = createContext();

export const OrderProvider = ({ children }) => {
  const [state, dispatch] = useReducer(orderReducer, initialState);

  // CRUD & fetchers
  const placeOrder = async (orderData) => {
    try {
      dispatch({ type: ORDER_ACTIONS.SET_LOADING, payload: true });
      const response = await orderAPI.placeOrder(orderData);
      const order = response.data.order;
      dispatch({ type: ORDER_ACTIONS.ADD_ORDER, payload: order });
      dispatch({ type: ORDER_ACTIONS.SET_LOADING, payload: false });
      return { success: true, order };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to place order';
      dispatch({ type: ORDER_ACTIONS.SET_ERROR, payload: errorMessage });
      return { success: false, error: errorMessage };
    }
  };

  const fetchOrders = async (filters = {}) => {
    try {
      dispatch({ type: ORDER_ACTIONS.SET_LOADING, payload: true });
      const response = await orderAPI.getOrders(filters);
      const { orders, pagination } = response.data;
      dispatch({ type: ORDER_ACTIONS.SET_ORDERS, payload: orders });
      if (pagination) dispatch({ type: ORDER_ACTIONS.SET_PAGINATION, payload: pagination });
    } catch (error) {
      dispatch({ type: ORDER_ACTIONS.SET_ERROR, payload: error.response?.data?.message || 'Failed to fetch orders' });
    }
  };

  const fetchOrderById = async (orderId) => {
    try {
      dispatch({ type: ORDER_ACTIONS.SET_LOADING, payload: true });
      const response = await orderAPI.getOrderById(orderId);
      const order = response.data.order;
      dispatch({ type: ORDER_ACTIONS.SET_CURRENT_ORDER, payload: order });
      dispatch({ type: ORDER_ACTIONS.SET_LOADING, payload: false });
      return { success: true, order };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to fetch order';
      dispatch({ type: ORDER_ACTIONS.SET_ERROR, payload: errorMessage });
      return { success: false, error: errorMessage };
    }
  };

  const cancelOrder = async (orderId, reason) => {
    try {
      await orderAPI.cancelOrder(orderId, reason);
      dispatch({ type: ORDER_ACTIONS.CANCEL_ORDER, payload: { orderId } });
      return { success: true };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to cancel order';
      dispatch({ type: ORDER_ACTIONS.SET_ERROR, payload: errorMessage });
      return { success: false, error: errorMessage };
    }
  };

  const updateOrderStatus = async (orderId, status, notes) => {
    try {
      const response = await orderAPI.updateOrderStatus(orderId, status, notes);
      const updatedOrder = response.data.order;
      dispatch({ type: ORDER_ACTIONS.UPDATE_ORDER_STATUS, payload: { orderId, status, updatedOrder } });
      return { success: true };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to update order status';
      dispatch({ type: ORDER_ACTIONS.SET_ERROR, payload: errorMessage });
      return { success: false, error: errorMessage };
    }
  };

  const uploadOrderDocuments = async (orderId, documentType, file) => {
    try {
      await orderAPI.uploadDocument(orderId, documentType, file);
      if (state.currentOrder && state.currentOrder._id === orderId) {
        await fetchOrderById(orderId);
      }
      return { success: true };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to upload document';
      dispatch({ type: ORDER_ACTIONS.SET_ERROR, payload: errorMessage });
      return { success: false, error: errorMessage };
    }
  };

  const fetchOrderStatistics = async () => {
    try {
      const response = await orderAPI.getOrderStatistics();
      const statistics = response.data.stats;
      const formattedStats = statistics.reduce((acc, stat) => {
        acc[stat._id] = stat.count;
        return acc;
      }, { total: statistics.reduce((sum, stat) => sum + stat.count, 0), pending: 0, preparing: 0, ready: 0, picked_up: 0, cancelled: 0 });
      dispatch({ type: ORDER_ACTIONS.SET_STATISTICS, payload: formattedStats });
    } catch (error) {
      dispatch({ type: ORDER_ACTIONS.SET_ERROR, payload: error.response?.data?.message || 'Failed to fetch statistics' });
    }
  };

  // Helpers
  const getOrdersByStatus = (status) => (
    status === 'all' ? state.orders : state.orders.filter(order => order.status === status)
  );

  const canCancelOrder = (order) => {
    if (!order) return false;
    const cancellableStatuses = ['pending', 'preparing'];
    return cancellableStatuses.includes(order.status) && !order.cancelledAt;
  };

  const getOrderStatusColor = (status) => {
    const colors = {
      pending: 'warning',
      preparing: 'info',
      ready: 'success',
      picked_up: 'primary',
      cancelled: 'error'
    };
    return colors[status] || 'default';
  };

  const clearError = () => dispatch({ type: ORDER_ACTIONS.CLEAR_ERROR });
  const clearCurrentOrder = () => dispatch({ type: ORDER_ACTIONS.SET_CURRENT_ORDER, payload: null });

  return (
    <OrderContext.Provider value={{
      ...state,
      placeOrder,
      fetchOrders,
      fetchOrderById,
      cancelOrder,
      updateOrderStatus,
      uploadOrderDocuments,
      fetchOrderStatistics,
      getOrdersByStatus,
      canCancelOrder,
      getOrderStatusColor,
      clearError,
      clearCurrentOrder
    }}>
      {children}
    </OrderContext.Provider>
  );
};

export const useOrder = () => {
  const context = useContext(OrderContext);
  if (!context) throw new Error('useOrder must be used within an OrderProvider');
  return context;
};

export default OrderContext;

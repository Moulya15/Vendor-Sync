import React, { createContext, useContext, useReducer } from 'react';
import { adminAPI } from '../api/adminApi';

const initialState = {
  users: [],
  pendingVendors: [],
  orders: [],
  dashboardData: {
    counts: {
      totalUsers: 0,
      totalVendors: 0,
      pendingVendors: 0,
      totalOrders: 0,
      totalProducts: 0
    },
    recentVendors: [],
    recentOrders: [],
    orderStats: [],
    userStats: [],
    revenueData: []
  },
  reports: null,
  isLoading: false,
  error: null,
  pagination: {
    current: 1,
    pages: 1,
    total: 0,
    limit: 20
  }
};

const ADMIN_ACTIONS = {
  SET_LOADING: 'SET_LOADING',
  SET_USERS: 'SET_USERS',
  SET_PENDING_VENDORS: 'SET_PENDING_VENDORS',
  SET_ORDERS: 'SET_ORDERS',
  SET_DASHBOARD_DATA: 'SET_DASHBOARD_DATA',
  SET_REPORTS: 'SET_REPORTS',
  UPDATE_USER_STATUS: 'UPDATE_USER_STATUS',
  APPROVE_VENDOR: 'APPROVE_VENDOR',
  REMOVE_USER: 'REMOVE_USER',
  SET_PAGINATION: 'SET_PAGINATION',
  SET_ERROR: 'SET_ERROR',
  CLEAR_ERROR: 'CLEAR_ERROR'
};

const adminReducer = (state, action) => {
  switch (action.type) {
    case ADMIN_ACTIONS.SET_LOADING:
      return { ...state, isLoading: action.payload };
    case ADMIN_ACTIONS.SET_USERS:
      return { ...state, users: action.payload, isLoading: false, error: null };
    case ADMIN_ACTIONS.SET_PENDING_VENDORS:
      return { ...state, pendingVendors: action.payload, isLoading: false, error: null };
    case ADMIN_ACTIONS.SET_ORDERS:
      return { ...state, orders: action.payload, isLoading: false, error: null };
    case ADMIN_ACTIONS.SET_DASHBOARD_DATA:
      return { ...state, dashboardData: action.payload, isLoading: false, error: null };
    case ADMIN_ACTIONS.SET_REPORTS:
      return { ...state, reports: action.payload, isLoading: false, error: null };
    case ADMIN_ACTIONS.UPDATE_USER_STATUS:
      return {
        ...state,
        users: state.users.map(user =>
          user._id === action.payload.userId
            ? { ...user, isActive: action.payload.isActive }
            : user
        ),
        error: null
      };
    case ADMIN_ACTIONS.APPROVE_VENDOR:
      return {
        ...state,
        pendingVendors: state.pendingVendors.filter(
          vendor => vendor._id !== action.payload.vendorId
        ),
        users: state.users.map(user =>
          user._id === action.payload.vendorId
            ? { ...user, isApproved: action.payload.approved }
            : user
        ),
        error: null
      };
    case ADMIN_ACTIONS.REMOVE_USER:
      return {
        ...state,
        users: state.users.filter(user => user._id !== action.payload),
        pendingVendors: state.pendingVendors.filter(v => v._id !== action.payload),
        error: null
      };
    case ADMIN_ACTIONS.SET_PAGINATION:
      return { ...state, pagination: { ...state.pagination, ...action.payload } };
    case ADMIN_ACTIONS.SET_ERROR:
      return { ...state, error: action.payload, isLoading: false };
    case ADMIN_ACTIONS.CLEAR_ERROR:
      return { ...state, error: null };
    default:
      return state;
  }
};

const AdminContext = createContext();

export const AdminProvider = ({ children }) => {
  const [state, dispatch] = useReducer(adminReducer, initialState);

  const fetchDashboardData = async () => {
    try {
      dispatch({ type: ADMIN_ACTIONS.SET_LOADING, payload: true });
      const response = await adminAPI.getDashboard();
      dispatch({ type: ADMIN_ACTIONS.SET_DASHBOARD_DATA, payload: response.data });
    } catch (error) {
      dispatch({
        type: ADMIN_ACTIONS.SET_ERROR,
        payload: error.response?.data?.message || 'Failed to fetch dashboard data'
      });
    }
  };

  const fetchUsers = async (filters = {}) => {
    try {
      dispatch({ type: ADMIN_ACTIONS.SET_LOADING, payload: true });
      const response = await adminAPI.getUsers(filters);
      const { users, pagination } = response.data;
      dispatch({ type: ADMIN_ACTIONS.SET_USERS, payload: users });
      if (pagination) dispatch({ type: ADMIN_ACTIONS.SET_PAGINATION, payload: pagination });
    } catch (error) {
      dispatch({
        type: ADMIN_ACTIONS.SET_ERROR,
        payload: error.response?.data?.message || 'Failed to fetch users'
      });
    }
  };

  const fetchPendingVendors = async (filters = {}) => {
    try {
      dispatch({ type: ADMIN_ACTIONS.SET_LOADING, payload: true });
      const response = await adminAPI.getPendingVendors(filters);
      const { vendors, pagination } = response.data;
      dispatch({ type: ADMIN_ACTIONS.SET_PENDING_VENDORS, payload: vendors });
      if (pagination) dispatch({ type: ADMIN_ACTIONS.SET_PAGINATION, payload: pagination });
    } catch (error) {
      dispatch({
        type: ADMIN_ACTIONS.SET_ERROR,
        payload: error.response?.data?.message || 'Failed to fetch pending vendors'
      });
    }
  };

  const updateVendorApproval = async (vendorId, approved, reason) => {
    try {
      await adminAPI.updateVendorApproval(vendorId, approved, reason);
      dispatch({ type: ADMIN_ACTIONS.APPROVE_VENDOR, payload: { vendorId, approved } });
      return { success: true };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to update vendor approval';
      dispatch({ type: ADMIN_ACTIONS.SET_ERROR, payload: errorMessage });
      return { success: false, error: errorMessage };
    }
  };

  const toggleUserStatus = async (userId) => {
    try {
      const response = await adminAPI.toggleUserStatus(userId);
      const user = response.data.user;
      dispatch({
        type: ADMIN_ACTIONS.UPDATE_USER_STATUS,
        payload: { userId, isActive: user.isActive }
      });
      return { success: true };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to toggle user status';
      dispatch({ type: ADMIN_ACTIONS.SET_ERROR, payload: errorMessage });
      return { success: false, error: errorMessage };
    }
  };

  const deleteUser = async (userId) => {
    try {
      await adminAPI.deleteUser(userId);
      dispatch({ type: ADMIN_ACTIONS.REMOVE_USER, payload: userId });
      return { success: true };
    } catch (error) {
      const errorMessage = error.response?.data?.message || 'Failed to delete user';
      dispatch({ type: ADMIN_ACTIONS.SET_ERROR, payload: errorMessage });
      return { success: false, error: errorMessage };
    }
  };

  const fetchAllOrders = async (filters = {}) => {
    try {
      dispatch({ type: ADMIN_ACTIONS.SET_LOADING, payload: true });
      const response = await adminAPI.getAllOrders(filters);
      const { orders, pagination } = response.data;
      dispatch({ type: ADMIN_ACTIONS.SET_ORDERS, payload: orders });
      if (pagination) dispatch({ type: ADMIN_ACTIONS.SET_PAGINATION, payload: pagination });
    } catch (error) {
      dispatch({
        type: ADMIN_ACTIONS.SET_ERROR,
        payload: error.response?.data?.message || 'Failed to fetch orders'
      });
    }
  };

  const generateReports = async (filters = {}) => {
    try {
      dispatch({ type: ADMIN_ACTIONS.SET_LOADING, payload: true });
      const response = await adminAPI.getReports(filters);
      dispatch({ type: ADMIN_ACTIONS.SET_REPORTS, payload: response.data });
    } catch (error) {
      dispatch({
        type: ADMIN_ACTIONS.SET_ERROR,
        payload: error.response?.data?.message || 'Failed to generate reports'
      });
    }
  };

  const getUserStatistics = () => {
    const { userStats } = state.dashboardData;
    return userStats.reduce((acc, stat) => {
      acc[stat._id] = stat.count;
      return acc;
    }, { customer: 0, vendor: 0, admin: 0 });
  };

  const getOrderStatistics = () => {
    const { orderStats } = state.dashboardData;
    return orderStats.reduce((acc, stat) => {
      acc[stat._id] = { count: stat.count, amount: stat.totalAmount };
      return acc;
    }, {
      pending: { count: 0, amount: 0 },
      preparing: { count: 0, amount: 0 },
      ready: { count: 0, amount: 0 },
      picked_up: { count: 0, amount: 0 },
      cancelled: { count: 0, amount: 0 }
    });
  };

  const clearError = () => dispatch({ type: ADMIN_ACTIONS.CLEAR_ERROR });

  return (
    <AdminContext.Provider value={{
      ...state,
      fetchDashboardData,
      fetchUsers,
      fetchPendingVendors,
      updateVendorApproval,
      toggleUserStatus,
      deleteUser,
      fetchAllOrders,
      generateReports,
      getUserStatistics,
      getOrderStatistics,
      clearError
    }}>
      {children}
    </AdminContext.Provider>
  );
};

export const useAdmin = () => {
  const context = useContext(AdminContext);
  if (!context) throw new Error('useAdmin must be used within an AdminProvider');
  return context;
};

export default AdminContext;

import apiClient from './axiosConfig';

export const userAPI = {
  // Get customer dashboard data
  getCustomerDashboard: async () => {
    return apiClient.get('/customers/dashboard');
  },

  // Browse vendors
  browseVendors: async (filters = {}) => {
    const params = new URLSearchParams();
    Object.keys(filters).forEach((key) => {
      if (filters[key] !== null && filters[key] !== undefined && filters[key] !== '') {
        params.append(key, filters[key]);
      }
    });
    return apiClient.get(`/customers/vendors?${params.toString()}`);
  },

  // Get vendor products
  getVendorProducts: async (vendorId, filters = {}) => {
    const params = new URLSearchParams();
    Object.keys(filters).forEach((key) => {
      if (filters[key] !== null && filters[key] !== undefined && filters[key] !== '') {
        params.append(key, filters[key]);
      }
    });
    return apiClient.get(`/customers/vendors/${vendorId}/products?${params.toString()}`);
  },

  // Get customer orders
  getCustomerOrders: async (filters = {}) => {
    const params = new URLSearchParams();
    Object.keys(filters).forEach((key) => {
      if (filters[key] !== null && filters[key] !== undefined && filters[key] !== '') {
        params.append(key, filters[key]);
      }
    });
    return apiClient.get(`/customers/orders?${params.toString()}`);
  },

  // Get single order details
  getOrderDetails: async (orderId) => {
    return apiClient.get(`/customers/orders/${orderId}`);
  },

  // Cancel order
  cancelOrder: async (orderId, reason) => {
    return apiClient.put(`/customers/orders/${orderId}/cancel`, { reason });
  },

  // Upload order documents
  uploadOrderDocument: async (orderId, documentType, file) => {
    const formData = new FormData();
    formData.append('documentType', documentType);
    formData.append('document', file);
    return apiClient.post(`/customers/orders/${orderId}/documents`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  }
};

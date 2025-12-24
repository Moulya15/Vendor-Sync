import apiClient, { createFormData } from './axiosConfig';

export const orderAPI = {
  // Place new order
  placeOrder: async (orderData) => {
    return apiClient.post('/orders', orderData);
  },

  // Get user orders (customer, vendor, or admin view)
  getOrders: async (filters = {}) => {
    const params = new URLSearchParams();
    Object.keys(filters).forEach((key) => {
      if (filters[key] !== null && filters[key] !== undefined && filters[key] !== '') {
        params.append(key, filters[key]);
      }
    });
    return apiClient.get(`/orders?${params.toString()}`);
  },

  // Get single order by ID
  getOrderById: async (orderId) => {
    return apiClient.get(`/orders/${orderId}`);
  },

  // Update order status (vendor/admin only)
  updateOrderStatus: async (orderId, status, notes) => {
    return apiClient.put(`/orders/${orderId}/status`, { status, notes });
  },

  // Cancel order (customer only)
  cancelOrder: async (orderId, reason) => {
    return apiClient.put(`/orders/${orderId}/cancel`, { reason });
  },

  // Upload order documents
  uploadDocument: async (orderId, documentType, file) => {
    const formData = new FormData();
    formData.append('documentType', documentType);
    formData.append('document', file);
    return apiClient.post(`/orders/${orderId}/documents`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  // Get order statistics
  getOrderStatistics: async () => {
    return apiClient.get('/orders/statistics');
  }
};

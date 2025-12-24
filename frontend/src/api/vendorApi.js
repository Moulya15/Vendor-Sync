import apiClient, { createFormData } from './axiosConfig';

export const vendorAPI = {
  // Get vendor dashboard data
  getDashboard: async () => {
    return apiClient.get('/vendors/dashboard');
  },

  // Get vendor products
  getProducts: async (filters = {}) => {
    const params = new URLSearchParams();
    Object.keys(filters).forEach((key) => {
      if (filters[key] !== null && filters[key] !== undefined && filters[key] !== '') {
        params.append(key, filters[key]);
      }
    });
    return apiClient.get(`/vendors/products?${params.toString()}`);
  },

  // Add new product
  addProduct: async (productData, images) => {
    const files = {};
    if (images && images.length > 0) {
      files.productImages = images;
    }
    const formData = createFormData(productData, files);
    return apiClient.post('/vendors/products', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  // Update product
  updateProduct: async (productId, productData, images) => {
    const files = {};
    if (images && images.length > 0) {
      files.productImages = images;
    }
    const formData = createFormData(productData, files);
    return apiClient.put(`/vendors/products/${productId}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },

  // Delete product
  deleteProduct: async (productId) => {
    return apiClient.delete(`/vendors/products/${productId}`);
  },

  // Get vendor orders
  getOrders: async (filters = {}) => {
    const params = new URLSearchParams();
    Object.keys(filters).forEach((key) => {
      if (filters[key] !== null && filters[key] !== undefined && filters[key] !== '') {
        params.append(key, filters[key]);
      }
    });
    return apiClient.get(`/vendors/orders?${params.toString()}`);
  },

  // Update order status
  updateOrderStatus: async (orderId, status, notes) => {
    return apiClient.put(`/vendors/orders/${orderId}/status`, { status, notes });
  },

  // Verify document
  verifyDocument: async (orderId, documentId, verified, notes) => {
    return apiClient.put(`/vendors/orders/${orderId}/documents/${documentId}/verify`, {
      verified,
      notes,
    });
  }
};

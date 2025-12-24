import apiClient from './axiosConfig';

export const productAPI = {
  // Get vendors for customer browsing
  getVendors: async (filters = {}) => {
    const params = new URLSearchParams();
    Object.keys(filters).forEach((key) => {
      if (filters[key] !== null && filters[key] !== undefined && filters[key] !== '') {
        params.append(key, filters[key]);
      }
    });
    return apiClient.get(`/customers/vendors?${params.toString()}`);
  },

  // Get products from specific vendor
  getVendorProducts: async (vendorId, filters = {}) => {
    const params = new URLSearchParams();
    Object.keys(filters).forEach((key) => {
      if (filters[key] !== null && filters[key] !== undefined && filters[key] !== '') {
        params.append(key, filters[key]);
      }
    });
    return apiClient.get(`/customers/vendors/${vendorId}/products?${params.toString()}`);
  },

  // Search products across all vendors
  searchProducts: async (searchTerm, filters = {}) => {
    const params = new URLSearchParams();
    params.append('search', searchTerm);
    Object.keys(filters).forEach((key) => {
      if (filters[key] !== null && filters[key] !== undefined && filters[key] !== '') {
        params.append(key, filters[key]);
      }
    });
    return apiClient.get(`/products/search?${params.toString()}`);
  },

  // Get single product details
  getProductById: async (productId) => {
    return apiClient.get(`/products/${productId}`);
  }
};

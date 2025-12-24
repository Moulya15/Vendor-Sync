import apiClient from './axiosConfig';

export const adminAPI = {
  // Get admin dashboard data
  getDashboard: async () => {
    return apiClient.get('/admin/dashboard');
  },

  // Get all users
  getUsers: async (filters = {}) => {
    const params = new URLSearchParams();
    Object.keys(filters).forEach((key) => {
      if (filters[key] !== null && filters[key] !== undefined && filters[key] !== '') {
        params.append(key, filters[key]);
      }
    });
    return apiClient.get(`/admin/users?${params.toString()}`);
  },

  // Get pending vendors for approval
  getPendingVendors: async (filters = {}) => {
    const params = new URLSearchParams();
    Object.keys(filters).forEach((key) => {
      if (filters[key] !== null && filters[key] !== undefined && filters[key] !== '') {
        params.append(key, filters[key]);
      }
    });
    return apiClient.get(`/admin/vendors/pending?${params.toString()}`);
  },

  // Update vendor approval status
  updateVendorApproval: async (vendorId, approved, reason) => {
    return apiClient.put(`/admin/vendors/${vendorId}/approval`, { approved, reason });
  },

  // Toggle user active status
  toggleUserStatus: async (userId) => {
    return apiClient.put(`/admin/users/${userId}/toggle-status`);
  },

  // Delete user
  deleteUser: async (userId) => {
    return apiClient.delete(`/admin/users/${userId}`);
  },

  // Get all orders (admin view)
  getAllOrders: async (filters = {}) => {
    const params = new URLSearchParams();
    Object.keys(filters).forEach((key) => {
      if (filters[key] !== null && filters[key] !== undefined && filters[key] !== '') {
        params.append(key, filters[key]);
      }
    });
    return apiClient.get(`/admin/orders?${params.toString()}`);
  },

  // Generate reports
  getReports: async (filters = {}) => {
    const params = new URLSearchParams();
    Object.keys(filters).forEach((key) => {
      if (filters[key] !== null && filters[key] !== undefined && filters[key] !== '') {
        params.append(key, filters[key]);
      }
    });
    return apiClient.get(`/admin/reports?${params.toString()}`);
  }
};

import { sendResponse } from '../utils/responseUtils.js';

// Check if user has admin role
export const requireAdmin = (req, res, next) => {
  if (req.user.role !== 'admin') {
    return sendResponse(res, 403, 'Access denied. Admin role required.');
  }
  next();
};

// Check if user has vendor role
export const requireVendor = (req, res, next) => {
  if (req.user.role !== 'vendor') {
    return sendResponse(res, 403, 'Access denied. Vendor role required.');
  }
  next();
};

// Check if user has customer role
export const requireCustomer = (req, res, next) => {
  if (req.user.role !== 'customer') {
    return sendResponse(res, 403, 'Access denied. Customer role required.');
  }
  next();
};

// Check if user is vendor or admin
export const requireVendorOrAdmin = (req, res, next) => {
  if (!['vendor', 'admin'].includes(req.user.role)) {
    return sendResponse(res, 403, 'Access denied. Vendor or Admin role required.');
  }
  next();
};

// Check if user is customer or admin  
export const requireCustomerOrAdmin = (req, res, next) => {
  if (!['customer', 'admin'].includes(req.user.role)) {
    return sendResponse(res, 403, 'Access denied. Customer or Admin role required.');
  }
  next();
};

// Check resource ownership or admin access
export const checkOwnershipOrAdmin = (Model, ownerField = 'user') => {
  return async (req, res, next) => {
    try {
      // Admin can access everything
      if (req.user.role === 'admin') {
        return next();
      }

      const resourceId = req.params.id || req.params.orderId || req.params.productId;
      const resource = await Model.findById(resourceId);

      if (!resource) {
        return sendResponse(res, 404, 'Resource not found');
      }

      // Check if user owns the resource
      const ownerId = resource[ownerField].toString();
      if (ownerId !== req.user.id) {
        return sendResponse(res, 403, 'Access denied. You can only access your own resources.');
      }

      req.resource = resource;
      next();
    } catch (error) {
      next(error);
    }
  };
};

// Check if user can access order (customer, vendor, or admin)
export const checkOrderAccess = async (req, res, next) => {
  try {
    const Order = (await import('../models/Order.js')).default;
    const orderId = req.params.orderId || req.params.id;
    
    const order = await Order.findById(orderId);
    if (!order) {
      return sendResponse(res, 404, 'Order not found');
    }

    const userRole = req.user.role;
    const userId = req.user.id;

    // Admin can access all orders
    if (userRole === 'admin') {
      req.order = order;
      return next();
    }

    // Customer can access their own orders
    if (userRole === 'customer' && order.customer.toString() === userId) {
      req.order = order;
      return next();
    }

    // Vendor can access orders for their products
    if (userRole === 'vendor' && order.vendor.toString() === userId) {
      req.order = order;
      return next();
    }

    return sendResponse(res, 403, 'Access denied. You cannot access this order.');

  } catch (error) {
    next(error);
  }
};

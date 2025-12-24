import User from '../models/User.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import { validationResult } from 'express-validator';
import { sendResponse } from '../utils/responseUtils.js';

// Get customer dashboard data
export const getDashboard = async (req, res, next) => {
  try {
    const customerId = req.user.id;

    // Get recent orders
    const recentOrders = await Order.find({ customer: customerId })
      .populate('vendor', 'name businessName')
      .populate('items.product', 'name images')
      .sort({ createdAt: -1 })
      .limit(5);

    // Get order statistics
    const orderStats = await Order.aggregate([
      { $match: { customer: mongoose.Types.ObjectId(customerId) } },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
          totalAmount: { $sum: '$totalAmount' }
        }
      }
    ]);

    sendResponse(res, 200, 'Dashboard data retrieved successfully', {
      recentOrders,
      orderStats
    });

  } catch (error) {
    next(error);
  }
};

// Browse vendors
export const browseVendors = async (req, res, next) => {
  try {
    const { category, location, search, page = 1, limit = 10 } = req.query;

    // Build query
    const query = {
      role: 'vendor',
      isApproved: true,
      isActive: true
    };

    if (category && category !== 'all') {
      query.category = category;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { businessName: { $regex: search, $options: 'i' } }
      ];
    }

    // Add location filter if provided
    if (location) {
      query['address.city'] = { $regex: location, $options: 'i' };
    }

    const skip = (page - 1) * limit;

    const vendors = await User.find(query)
      .select('name businessName category address profileImage')
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ name: 1 });

    const total = await User.countDocuments(query);

    sendResponse(res, 200, 'Vendors retrieved successfully', {
      vendors,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });

  } catch (error) {
    next(error);
  }
};

// Get vendor products
export const getVendorProducts = async (req, res, next) => {
  try {
    const { vendorId } = req.params;
    const { category, search, page = 1, limit = 20 } = req.query;

    // Verify vendor exists and is approved
    const vendor = await User.findOne({
      _id: vendorId,
      role: 'vendor',
      isApproved: true,
      isActive: true
    });

    if (!vendor) {
      return sendResponse(res, 404, 'Vendor not found or not available');
    }

    // Build product query
    const query = {
      vendor: vendorId,
      isActive: true
    };

    if (category && category !== 'all') {
      query.category = category;
    }

    if (search) {
      query.$text = { $search: search };
    }

    const skip = (page - 1) * limit;

    const products = await Product.find(query)
      .skip(skip)
      .limit(parseInt(limit))
      .sort(search ? { score: { $meta: 'textScore' } } : { createdAt: -1 });

    const total = await Product.countDocuments(query);

    sendResponse(res, 200, 'Products retrieved successfully', {
      vendor: {
        id: vendor._id,
        name: vendor.name,
        businessName: vendor.businessName,
        category: vendor.category
      },
      products,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });

  } catch (error) {
    next(error);
  }
};

// Get customer orders
export const getOrders = async (req, res, next) => {
  try {
    const customerId = req.user.id;
    const { status, page = 1, limit = 10 } = req.query;

    // Build query
    const query = { customer: customerId };
    
    if (status && status !== 'all') {
      query.status = status;
    }

    const skip = (page - 1) * limit;

    const orders = await Order.find(query)
      .populate('vendor', 'name businessName address phone')
      .populate('items.product', 'name images category')
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    const total = await Order.countDocuments(query);

    sendResponse(res, 200, 'Orders retrieved successfully', {
      orders,
      pagination: {
        current: parseInt(page),
        pages: Math.ceil(total / limit),
        total
      }
    });

  } catch (error) {
    next(error);
  }
};

// Get single order details
export const getOrderDetails = async (req, res, next) => {
  try {
    const { orderId } = req.params;
    const customerId = req.user.id;

    const order = await Order.findOne({
      _id: orderId,
      customer: customerId
    })
      .populate('vendor', 'name businessName address phone email')
      .populate('items.product', 'name images category specifications')
      .populate('statusHistory.updatedBy', 'name role');

    if (!order) {
      return sendResponse(res, 404, 'Order not found');
    }

    sendResponse(res, 200, 'Order details retrieved successfully', { order });

  } catch (error) {
    next(error);
  }
};

// Cancel order
export const cancelOrder = async (req, res, next) => {
  try {
    const { orderId } = req.params;
    const { reason } = req.body;
    const customerId = req.user.id;

    const order = await Order.findOne({
      _id: orderId,
      customer: customerId
    });

    if (!order) {
      return sendResponse(res, 404, 'Order not found');
    }

    // Check if order can be cancelled
    if (!order.canBeCancelled()) {
      return sendResponse(res, 400, 'Order cannot be cancelled at this stage');
    }

    // Update order status
    order.updateStatus('cancelled', customerId, reason || 'Cancelled by customer');
    order.cancellationReason = reason || 'Cancelled by customer';
    
    await order.save();

    sendResponse(res, 200, 'Order cancelled successfully', { order });

  } catch (error) {
    next(error);
  }
};

// Upload order documents
export const uploadOrderDocuments = async (req, res, next) => {
  try {
    const { orderId } = req.params;
    const { documentType } = req.body;
    const customerId = req.user.id;

    if (!req.file) {
      return sendResponse(res, 400, 'No file uploaded');
    }

    const order = await Order.findOne({
      _id: orderId,
      customer: customerId
    });

    if (!order) {
      return sendResponse(res, 404, 'Order not found');
    }

    // Add document to order
    order.uploadedDocuments.push({
      documentType,
      filePath: req.file.path,
      originalName: req.file.originalname,
      uploadedAt: new Date()
    });

    await order.save();

    sendResponse(res, 200, 'Document uploaded successfully', { 
      document: order.uploadedDocuments[order.uploadedDocuments.length - 1] 
    });

  } catch (error) {
    next(error);
  }
};

import User from '../models/User.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import { validationResult } from 'express-validator';
import { sendResponse } from '../utils/responseUtils.js';
import mongoose from 'mongoose';

// Get vendor dashboard
export const getDashboard = async (req, res, next) => {
  try {
    const vendorId = req.user.id;

    // Get recent orders
    const recentOrders = await Order.find({ vendor: vendorId })
      .populate('customer', 'name email phone')
      .sort({ createdAt: -1 })
      .limit(10);

    // Get order statistics
    const orderStats = await Order.aggregate([
      { $match: { vendor: mongoose.Types.ObjectId(vendorId) } },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
          totalAmount: { $sum: '$totalAmount' }
        }
      }
    ]);

    // Get product count
    const productCount = await Product.countDocuments({ 
      vendor: vendorId, 
      isActive: true 
    });

    // Get low stock products
    const lowStockProducts = await Product.find({
      vendor: vendorId,
      isActive: true,
      stock: { $lte: 10 }
    }).select('name stock').limit(5);

    // Calculate revenue (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const revenueData = await Order.aggregate([
      {
        $match: {
          vendor: mongoose.Types.ObjectId(vendorId),
          status: 'picked_up',
          createdAt: { $gte: thirtyDaysAgo }
        }
      },
      {
        $group: {
          _id: null,
          totalRevenue: { $sum: '$totalAmount' },
          orderCount: { $sum: 1 }
        }
      }
    ]);

    sendResponse(res, 200, 'Dashboard data retrieved successfully', {
      recentOrders,
      orderStats,
      productCount,
      lowStockProducts,
      revenue: revenueData[0] || { totalRevenue: 0, orderCount: 0 }
    });

  } catch (error) {
    next(error);
  }
};

// Get vendor products
export const getProducts = async (req, res, next) => {
  try {
    const vendorId = req.user.id;
    const { category, status, search, page = 1, limit = 20 } = req.query;

    // Build query
    const query = { vendor: vendorId };

    if (category && category !== 'all') {
      query.category = category;
    }

    if (status === 'active') {
      query.isActive = true;
    } else if (status === 'inactive') {
      query.isActive = false;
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

// Add new product
export const addProduct = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return sendResponse(res, 400, 'Validation failed', null, errors.array());
    }

    const vendorId = req.user.id;
    const productData = {
      ...req.body,
      vendor: vendorId
    };

    // Handle image uploads
    if (req.files && req.files.length > 0) {
      productData.images = req.files.map(file => file.path);
    }

    // Parse arrays from form data
    if (typeof productData.documentsRequired === 'string') {
      try {
        productData.documentsRequired = JSON.parse(productData.documentsRequired);
      } catch (e) {
        productData.documentsRequired = productData.documentsRequired.split(',');
      }
    }

    if (typeof productData.tags === 'string') {
      productData.tags = productData.tags.split(',').map(tag => tag.trim());
    }

    const product = await Product.create(productData);

    sendResponse(res, 201, 'Product added successfully', { product });

  } catch (error) {
    next(error);
  }
};

// Update product
export const updateProduct = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return sendResponse(res, 400, 'Validation failed', null, errors.array());
    }

    const { productId } = req.params;
    const vendorId = req.user.id;

    const product = await Product.findOne({
      _id: productId,
      vendor: vendorId
    });

    if (!product) {
      return sendResponse(res, 404, 'Product not found');
    }

    const updateData = { ...req.body };

    // Handle new image uploads
    if (req.files && req.files.length > 0) {
      updateData.images = [...(product.images || []), ...req.files.map(file => file.path)];
    }

    // Parse arrays from form data
    if (typeof updateData.documentsRequired === 'string') {
      try {
        updateData.documentsRequired = JSON.parse(updateData.documentsRequired);
      } catch (e) {
        updateData.documentsRequired = updateData.documentsRequired.split(',');
      }
    }

    if (typeof updateData.tags === 'string') {
      updateData.tags = updateData.tags.split(',').map(tag => tag.trim());
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      productId,
      updateData,
      { new: true, runValidators: true }
    );

    sendResponse(res, 200, 'Product updated successfully', { product: updatedProduct });

  } catch (error) {
    next(error);
  }
};

// Delete product
export const deleteProduct = async (req, res, next) => {
  try {
    const { productId } = req.params;
    const vendorId = req.user.id;

    const product = await Product.findOneAndDelete({
      _id: productId,
      vendor: vendorId
    });

    if (!product) {
      return sendResponse(res, 404, 'Product not found');
    }

    sendResponse(res, 200, 'Product deleted successfully');

  } catch (error) {
    next(error);
  }
};

// Get vendor orders
export const getOrders = async (req, res, next) => {
  try {
    const vendorId = req.user.id;
    const { status, page = 1, limit = 20 } = req.query;

    // Build query
    const query = { vendor: vendorId };
    
    if (status && status !== 'all') {
      query.status = status;
    }

    const skip = (page - 1) * limit;

    const orders = await Order.find(query)
      .populate('customer', 'name email phone address')
      .populate('items.product', 'name images')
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

// Update order status
export const updateOrderStatus = async (req, res, next) => {
  try {
    const { orderId } = req.params;
    const { status, notes } = req.body;
    const vendorId = req.user.id;

    const order = await Order.findOne({
      _id: orderId,
      vendor: vendorId
    });

    if (!order) {
      return sendResponse(res, 404, 'Order not found');
    }

    // Validate status transition
    const validTransitions = {
      pending: ['preparing', 'cancelled'],
      preparing: ['ready', 'cancelled'],
      ready: ['picked_up'],
      picked_up: [],
      cancelled: []
    };

    if (!validTransitions[order.status].includes(status)) {
      return sendResponse(res, 400, `Cannot change status from ${order.status} to ${status}`);
    }

    // Update order status
    order.updateStatus(status, vendorId, notes);

    if (status === 'picked_up') {
      order.actualPickupTime = new Date();
    }

    await order.save();

    sendResponse(res, 200, 'Order status updated successfully', { order });

  } catch (error) {
    next(error);
  }
};

// Verify uploaded documents
export const verifyDocument = async (req, res, next) => {
  try {
    const { orderId, documentId } = req.params;
    const { verified, notes } = req.body;
    const vendorId = req.user.id;

    const order = await Order.findOne({
      _id: orderId,
      vendor: vendorId
    });

    if (!order) {
      return sendResponse(res, 404, 'Order not found');
    }

    const document = order.uploadedDocuments.id(documentId);
    if (!document) {
      return sendResponse(res, 404, 'Document not found');
    }

    document.verified = verified;
    document.verifiedBy = vendorId;
    
    // Add verification note to order status history
    order.statusHistory.push({
      status: order.status,
      timestamp: new Date(),
      updatedBy: vendorId,
      notes: `Document ${document.documentType} ${verified ? 'verified' : 'rejected'}. ${notes || ''}`
    });

    await order.save();

    sendResponse(res, 200, 'Document verification updated successfully', { document });

  } catch (error) {
    next(error);
  }
};

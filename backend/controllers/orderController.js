// import Order from '../models/Order.js';
// import Product from '../models/Product.js';
// import User from '../models/User.js';
// import { validationResult } from 'express-validator';
// import { sendResponse } from '../utils/responseUtils.js';
// import mongoose from 'mongoose';
// // Or if using require syntax:
// // const mongoose = require('mongoose');

// // Place new order
// export const placeOrder = async (req, res, next) => {
//   try {
//     const errors = validationResult(req);
//     if (!errors.isEmpty()) {
//       return sendResponse(res, 400, 'Validation failed', null, errors.array());
//     }

//     const customerId = req.user.id;
//     const { 
//       vendorId, 
//       items, 
//       scheduledPickupTime, 
//       pickupInstructions,
//       paymentMethod 
//     } = req.body;

//     // Verify vendor exists and is approved
//     const vendor = await User.findOne({
//       _id: vendorId,
//       role: 'vendor',
//       isApproved: true,
//       isActive: true
//     });

//     if (!vendor) {
//       return sendResponse(res, 404, 'Vendor not found or not available');
//     }

//     // Verify all products exist and calculate total
//     let totalAmount = 0;
//     const orderItems = [];

//     for (const item of items) {
//       const product = await Product.findOne({
//         _id: item.productId,
//         vendor: vendorId,
//         isActive: true
//       });

//       if (!product) {
//         return sendResponse(res, 404, `Product ${item.productId} not found or not available`);
//       }

//       // Check stock availability
//       if (product.stock < item.quantity) {
//         return sendResponse(res, 400, `Insufficient stock for product ${product.name}. Available: ${product.stock}, Requested: ${item.quantity}`);
//       }

//       // Check expiry date
//       if (product.expiryDate && product.expiryDate < new Date()) {
//         return sendResponse(res, 400, `Product ${product.name} has expired`);
//       }

//       const subtotal = product.price * item.quantity;
//       totalAmount += subtotal;

//       orderItems.push({
//         product: product._id,
//         quantity: item.quantity,
//         price: product.price,
//         subtotal
//       });

//       // Update product stock
//       product.stock -= item.quantity;
//       await product.save();
//     }

//     // Create order
//     const order = new Order({
//       customer: customerId,
//       vendor: vendorId,
//       items: orderItems,
//       totalAmount,
//       scheduledPickupTime: new Date(scheduledPickupTime),
//       pickupInstructions,
//       paymentMethod: paymentMethod || 'cash_on_pickup'
//     });

//     await order.save();

//     // Populate the created order
//     const populatedOrder = await Order.findById(order._id)
//       .populate('vendor', 'name businessName address phone')
//       .populate('items.product', 'name images category')
//       .populate('customer', 'name email phone');

//     sendResponse(res, 201, 'Order placed successfully', { order: populatedOrder });

//   } catch (error) {
//     next(error);
//   }
// };

// // Get order by ID
// export const getOrderById = async (req, res, next) => {
//   try {
//     const { orderId } = req.params;
//     const userId = req.user.id;
//     const userRole = req.user.role;

//     // Build query based on user role
//     let query = { _id: orderId };
    
//     if (userRole === 'customer') {
//       query.customer = userId;
//     } else if (userRole === 'vendor') {
//       query.vendor = userId;
//     }
//     // Admin can see all orders

//     const order = await Order.findOne(query)
//       .populate('customer', 'name email phone address')
//       .populate('vendor', 'name businessName address phone email category')
//       .populate('items.product', 'name images category specifications documentsRequired')
//       .populate('statusHistory.updatedBy', 'name role')
//       .populate('uploadedDocuments.verifiedBy', 'name role');

//     if (!order) {
//       return sendResponse(res, 404, 'Order not found');
//     }

//     sendResponse(res, 200, 'Order retrieved successfully', { order });

//   } catch (error) {
//     next(error);
//   }
// };

// // Update order status (for vendors and admin)
// export const updateOrderStatus = async (req, res, next) => {
//   try {
//     const { orderId } = req.params;
//     const { status, notes } = req.body;
//     const userId = req.user.id;
//     const userRole = req.user.role;

//     // Validate status
//     const validStatuses = ['pending', 'preparing', 'ready', 'picked_up', 'cancelled'];
//     if (!validStatuses.includes(status)) {
//       return sendResponse(res, 400, 'Invalid status');
//     }

//     // Find order
//     let query = { _id: orderId };
//     if (userRole === 'vendor') {
//       query.vendor = userId;
//     }

//     const order = await Order.findOne(query);
//     if (!order) {
//       return sendResponse(res, 404, 'Order not found');
//     }

//     // Check if status transition is valid
//     const validTransitions = {
//       pending: ['preparing', 'cancelled'],
//       preparing: ['ready', 'cancelled'],
//       ready: ['picked_up'],
//       picked_up: [],
//       cancelled: []
//     };

//     if (!validTransitions[order.status].includes(status)) {
//       return sendResponse(res, 400, `Cannot change status from ${order.status} to ${status}`);
//     }

//     // Update order
//     order.updateStatus(status, userId, notes);

//     if (status === 'picked_up') {
//       order.actualPickupTime = new Date();
//       order.paymentStatus = 'paid'; // Assume payment on pickup
//     }

//     await order.save();

//     // Populate updated order
//     const updatedOrder = await Order.findById(order._id)
//       .populate('customer', 'name email phone')
//       .populate('vendor', 'name businessName')
//       .populate('statusHistory.updatedBy', 'name role');

//     sendResponse(res, 200, 'Order status updated successfully', { order: updatedOrder });

//   } catch (error) {
//     next(error);
//   }
// };

// // Cancel order (for customers)
// export const cancelOrder = async (req, res, next) => {
//   try {
//     const { orderId } = req.params;
//     const { reason } = req.body;
//     const customerId = req.user.id;

//     const order = await Order.findOne({
//       _id: orderId,
//       customer: customerId
//     }).populate('items.product', 'name stock');

//     if (!order) {
//       return sendResponse(res, 404, 'Order not found');
//     }

//     // Check if order can be cancelled
//     if (!order.canBeCancelled()) {
//       return sendResponse(res, 400, 'Order cannot be cancelled at this stage');
//     }

//     // Restore product stock
//     for (const item of order.items) {
//       if (item.product) {
//         await Product.findByIdAndUpdate(
//           item.product._id,
//           { $inc: { stock: item.quantity } }
//         );
//       }
//     }

//     // Update order status
//     order.updateStatus('cancelled', customerId, reason || 'Cancelled by customer');
//     order.cancellationReason = reason || 'Cancelled by customer';
    
//     await order.save();

//     sendResponse(res, 200, 'Order cancelled successfully', { order });

//   } catch (error) {
//     next(error);
//   }
// };

// // Upload order documents
// export const uploadOrderDocuments = async (req, res, next) => {
//   try {
//     const { orderId } = req.params;
//     const { documentType } = req.body;
//     const customerId = req.user.id;

//     if (!req.file) {
//       return sendResponse(res, 400, 'No file uploaded');
//     }

//     const order = await Order.findOne({
//       _id: orderId,
//       customer: customerId
//     });

//     if (!order) {
//       return sendResponse(res, 404, 'Order not found');
//     }

//     // Check if order requires this document type
//     let requiresDoc = false;
//     for (const item of order.items) {
//       const product = await Product.findById(item.product);
//       if (product && product.documentsRequired && product.documentsRequired.includes(documentType)) {
//         requiresDoc = true;
//         break;
//       }
//     }

//     if (!requiresDoc) {
//       return sendResponse(res, 400, 'This document type is not required for this order');
//     }

//     // Add document to order
//     order.uploadedDocuments.push({
//       documentType,
//       filePath: req.file.path,
//       originalName: req.file.originalname,
//       uploadedAt: new Date()
//     });

//     await order.save();

//     sendResponse(res, 200, 'Document uploaded successfully', { 
//       document: order.uploadedDocuments[order.uploadedDocuments.length - 1] 
//     });

//   } catch (error) {
//     next(error);
//   }
// };

// // Get order statistics
// export const getOrderStatistics = async (req, res, next) => {
//   try {
//     const userId = req.user.id;
//     const userRole = req.user.role;

//     let matchStage = {};
    
//     if (userRole === 'customer') {
//       matchStage.customer = mongoose.Types.ObjectId(userId);
//     } else if (userRole === 'vendor') {
//       matchStage.vendor = mongoose.Types.ObjectId(userId);
//     }
//     // Admin sees all orders

//     const stats = await Order.aggregate([
//       { $match: matchStage },
//       {
//         $group: {
//           _id: '$status',
//           count: { $sum: 1 },
//           totalAmount: { $sum: '$totalAmount' }
//         }
//       }
//     ]);

//     const totalOrders = await Order.countDocuments(matchStage);
//     const totalRevenue = await Order.aggregate([
//       { $match: { ...matchStage, status: 'picked_up' } },
//       { $group: { _id: null, total: { $sum: '$totalAmount' } } }
//     ]);

//     sendResponse(res, 200, 'Order statistics retrieved successfully', {
//       stats,
//       totalOrders,
//       totalRevenue: totalRevenue[0]?.total || 0
//     });

//   } catch (error) {
//     next(error);
//   }
// };




















import Order from '../models/Order.js';
import Product from '../models/Product.js';
import User from '../models/User.js';
import { validationResult } from 'express-validator';
import { sendResponse } from '../utils/responseUtils.js';
import mongoose from 'mongoose';

// Place new order
export const placeOrder = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return sendResponse(res, 400, 'Validation failed', null, errors.array());
    }

    const customerId = req.user.id;
    const { 
      vendorId, 
      items, 
      scheduledPickupTime, 
      pickupInstructions,
      paymentMethod 
    } = req.body;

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

    // Verify all products exist and calculate total
    let totalAmount = 0;
    const orderItems = [];

    for (const item of items) {
      const product = await Product.findOne({
        _id: item.productId,
        vendor: vendorId,
        isActive: true
      });

      if (!product) {
        return sendResponse(res, 404, `Product ${item.productId} not found or not available`);
      }

      // Check stock availability
      if (product.stock < item.quantity) {
        return sendResponse(res, 400, `Insufficient stock for product ${product.name}. Available: ${product.stock}, Requested: ${item.quantity}`);
      }

      // Check expiry date
      if (product.expiryDate && product.expiryDate < new Date()) {
        return sendResponse(res, 400, `Product ${product.name} has expired`);
      }

      const subtotal = product.price * item.quantity;
      totalAmount += subtotal;

      orderItems.push({
        product: product._id,
        quantity: item.quantity,
        price: product.price,
        subtotal
      });

      // Update product stock
      product.stock -= item.quantity;
      await product.save();
    }

    // Create order
    const order = new Order({
      customer: customerId,
      vendor: vendorId,
      items: orderItems,
      totalAmount,
      scheduledPickupTime: new Date(scheduledPickupTime),
      pickupInstructions,
      paymentMethod: paymentMethod || 'cash_on_pickup'
    });

    await order.save();

    // Populate the created order
    const populatedOrder = await Order.findById(order._id)
      .populate('vendor', 'name businessName address phone')
      .populate('items.product', 'name images category')
      .populate('customer', 'name email phone');

    sendResponse(res, 201, 'Order placed successfully', { order: populatedOrder });

  } catch (error) {
    next(error);
  }
};

// Get order by ID
export const getOrderById = async (req, res, next) => {
  try {
    const { orderId } = req.params;
    const userId = req.user.id;
    const userRole = req.user.role;

    // Build query based on user role
    let query = { _id: orderId };
    
    if (userRole === 'customer') {
      query.customer = userId;
    } else if (userRole === 'vendor') {
      query.vendor = userId;
    }
    // Admin can see all orders

    const order = await Order.findOne(query)
      .populate('customer', 'name email phone address')
      .populate('vendor', 'name businessName address phone email category')
      .populate('items.product', 'name images category specifications documentsRequired')
      .populate('statusHistory.updatedBy', 'name role')
      .populate('uploadedDocuments.verifiedBy', 'name role');

    if (!order) {
      return sendResponse(res, 404, 'Order not found');
    }

    sendResponse(res, 200, 'Order retrieved successfully', { order });

  } catch (error) {
    next(error);
  }
};

// Update order status (for vendors and admin)
export const updateOrderStatus = async (req, res, next) => {
  try {
    const { orderId } = req.params;
    const { status, notes } = req.body;
    const userId = req.user.id;
    const userRole = req.user.role;

    // Validate status
    const validStatuses = ['pending', 'preparing', 'ready', 'picked_up', 'cancelled'];
    if (!validStatuses.includes(status)) {
      return sendResponse(res, 400, 'Invalid status');
    }

    // Find order
    let query = { _id: orderId };
    if (userRole === 'vendor') {
      query.vendor = userId;
    }

    const order = await Order.findOne(query);
    if (!order) {
      return sendResponse(res, 404, 'Order not found');
    }

    // Check if status transition is valid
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

    // Update order
    order.updateStatus(status, userId, notes);

    if (status === 'picked_up') {
      order.actualPickupTime = new Date();
      order.paymentStatus = 'paid'; // Assume payment on pickup
    }

    await order.save();

    // Populate updated order
    const updatedOrder = await Order.findById(order._id)
      .populate('customer', 'name email phone')
      .populate('vendor', 'name businessName')
      .populate('statusHistory.updatedBy', 'name role');

    sendResponse(res, 200, 'Order status updated successfully', { order: updatedOrder });

  } catch (error) {
    next(error);
  }
};

// Cancel order (for customers)
export const cancelOrder = async (req, res, next) => {
  try {
    const { orderId } = req.params;
    const { reason } = req.body;
    const customerId = req.user.id;

    const order = await Order.findOne({
      _id: orderId,
      customer: customerId
    }).populate('items.product', 'name stock');

    if (!order) {
      return sendResponse(res, 404, 'Order not found');
    }

    // Check if order can be cancelled
    if (!order.canBeCancelled()) {
      return sendResponse(res, 400, 'Order cannot be cancelled at this stage');
    }

    // Restore product stock
    for (const item of order.items) {
      if (item.product) {
        await Product.findByIdAndUpdate(
          item.product._id,
          { $inc: { stock: item.quantity } }
        );
      }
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

    // Check if order requires this document type
    let requiresDoc = false;
    for (const item of order.items) {
      const product = await Product.findById(item.product);
      if (product && product.documentsRequired && product.documentsRequired.includes(documentType)) {
        requiresDoc = true;
        break;
      }
    }

    if (!requiresDoc) {
      return sendResponse(res, 400, 'This document type is not required for this order');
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

// Get order statistics
export const getOrderStatistics = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const userRole = req.user.role;

    let matchStage = {};
    
    if (userRole === 'customer') {
      matchStage.customer = new mongoose.Types.ObjectId(userId);
    } else if (userRole === 'vendor') {
      matchStage.vendor = new mongoose.Types.ObjectId(userId);
    }
    // Admin sees all orders

    const stats = await Order.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
          totalAmount: { $sum: '$totalAmount' }
        }
      }
    ]);

    const totalOrders = await Order.countDocuments(matchStage);
    const totalRevenue = await Order.aggregate([
      { $match: { ...matchStage, status: 'picked_up' } },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } }
    ]);

    sendResponse(res, 200, 'Order statistics retrieved successfully', {
      stats,
      totalOrders,
      totalRevenue: totalRevenue[0]?.total || 0
    });

  } catch (error) {
    next(error);
  }
};

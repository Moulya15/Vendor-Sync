import User from '../models/User.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import { validationResult } from 'express-validator';
import { sendResponse } from '../utils/responseUtils.js';
import mongoose from 'mongoose';

// Get admin dashboard
export const getDashboard = async (req, res, next) => {
  try {
    // Get counts
    const totalUsers = await User.countDocuments();
    const totalVendors = await User.countDocuments({ role: 'vendor' });
    const pendingVendors = await User.countDocuments({ role: 'vendor', isApproved: false });
    const totalOrders = await Order.countDocuments();
    const totalProducts = await Product.countDocuments();

    // Get recent activities
    const recentVendors = await User.find({ role: 'vendor' })
      .sort({ createdAt: -1 })
      .limit(5)
      .select('name businessName category isApproved createdAt');

    const recentOrders = await Order.find()
      .populate('customer', 'name')
      .populate('vendor', 'name businessName')
      .sort({ createdAt: -1 })
      .limit(10);

    // Get statistics
    const orderStats = await Order.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 },
          totalAmount: { $sum: '$totalAmount' }
        }
      }
    ]);

    const userStats = await User.aggregate([
      {
        $group: {
          _id: '$role',
          count: { $sum: 1 }
        }
      }
    ]);

    // Revenue analytics (last 30 days)
    const thirtyDaysAgo = new Date();
    thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

    const revenueData = await Order.aggregate([
      {
        $match: {
          status: 'picked_up',
          createdAt: { $gte: thirtyDaysAgo }
        }
      },
      {
        $group: {
          _id: { $dateToString: { format: '%Y-%m-%d', date: '$createdAt' } },
          revenue: { $sum: '$totalAmount' },
          orders: { $sum: 1 }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    sendResponse(res, 200, 'Admin dashboard data retrieved successfully', {
      counts: {
        totalUsers,
        totalVendors,
        pendingVendors,
        totalOrders,
        totalProducts
      },
      recentVendors,
      recentOrders,
      orderStats,
      userStats,
      revenueData
    });

  } catch (error) {
    next(error);
  }
};

// Get all users
export const getUsers = async (req, res, next) => {
  try {
    const { role, status, search, page = 1, limit = 20 } = req.query;

    // Build query
    const query = {};

    if (role && role !== 'all') {
      query.role = role;
    }

    if (status === 'active') {
      query.isActive = true;
    } else if (status === 'inactive') {
      query.isActive = false;
    }

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { email: { $regex: search, $options: 'i' } },
        { businessName: { $regex: search, $options: 'i' } }
      ];
    }

    const skip = (page - 1) * limit;

    const users = await User.find(query)
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    const total = await User.countDocuments(query);

    sendResponse(res, 200, 'Users retrieved successfully', {
      users,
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

// Get pending vendor approvals
export const getPendingVendors = async (req, res, next) => {
  try {
    const { page = 1, limit = 20 } = req.query;
    const skip = (page - 1) * limit;

    const pendingVendors = await User.find({
      role: 'vendor',
      isApproved: false
    })
      .skip(skip)
      .limit(parseInt(limit))
      .sort({ createdAt: -1 });

    const total = await User.countDocuments({
      role: 'vendor',
      isApproved: false
    });

    sendResponse(res, 200, 'Pending vendors retrieved successfully', {
      vendors: pendingVendors,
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

// Approve/reject vendor
export const updateVendorApproval = async (req, res, next) => {
  try {
    const { vendorId } = req.params;
    const { approved, reason } = req.body;

    const vendor = await User.findOne({
      _id: vendorId,
      role: 'vendor'
    });

    if (!vendor) {
      return sendResponse(res, 404, 'Vendor not found');
    }

    vendor.isApproved = approved;
    
    // You might want to send email notification here
    // await sendVendorApprovalEmail(vendor, approved, reason);

    await vendor.save();

    const action = approved ? 'approved' : 'rejected';
    sendResponse(res, 200, `Vendor ${action} successfully`, { vendor });

  } catch (error) {
    next(error);
  }
};

// Toggle user active status
export const toggleUserStatus = async (req, res, next) => {
  try {
    const { userId } = req.params;

    const user = await User.findById(userId);
    if (!user) {
      return sendResponse(res, 404, 'User not found');
    }

    user.isActive = !user.isActive;
    await user.save();

    const status = user.isActive ? 'activated' : 'deactivated';
    sendResponse(res, 200, `User ${status} successfully`, { user });

  } catch (error) {
    next(error);
  }
};

// Get all orders (admin view)
export const getAllOrders = async (req, res, next) => {
  try {
    const { status, vendor, customer, page = 1, limit = 20 } = req.query;

    // Build query
    const query = {};

    if (status && status !== 'all') {
      query.status = status;
    }

    if (vendor) {
      query.vendor = vendor;
    }

    if (customer) {
      query.customer = customer;
    }

    const skip = (page - 1) * limit;

    const orders = await Order.find(query)
      .populate('customer', 'name email')
      .populate('vendor', 'name businessName')
      .populate('items.product', 'name category')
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

// Get system reports
export const getReports = async (req, res, next) => {
  try {
    const { startDate, endDate, type = 'overview' } = req.query;

    const dateFilter = {};
    if (startDate) dateFilter.$gte = new Date(startDate);
    if (endDate) dateFilter.$lte = new Date(endDate);

    const matchStage = Object.keys(dateFilter).length > 0 
      ? { createdAt: dateFilter } 
      : {};

    let reportData = {};

    switch (type) {
      case 'revenue':
        reportData = await Order.aggregate([
          { $match: { ...matchStage, status: 'picked_up' } },
          {
            $group: {
              _id: {
                year: { $year: '$createdAt' },
                month: { $month: '$createdAt' },
                day: { $dayOfMonth: '$createdAt' }
              },
              revenue: { $sum: '$totalAmount' },
              orders: { $sum: 1 }
            }
          },
          { $sort: { '_id.year': 1, '_id.month': 1, '_id.day': 1 } }
        ]);
        break;

      case 'vendors':
        reportData = await Order.aggregate([
          { $match: matchStage },
          {
            $group: {
              _id: '$vendor',
              totalOrders: { $sum: 1 },
              totalRevenue: { $sum: '$totalAmount' },
              avgOrderValue: { $avg: '$totalAmount' }
            }
          },
          {
            $lookup: {
              from: 'users',
              localField: '_id',
              foreignField: '_id',
              as: 'vendorInfo'
            }
          },
          { $unwind: '$vendorInfo' },
          {
            $project: {
              vendorName: '$vendorInfo.name',
              businessName: '$vendorInfo.businessName',
              category: '$vendorInfo.category',
              totalOrders: 1,
              totalRevenue: 1,
              avgOrderValue: 1
            }
          },
          { $sort: { totalRevenue: -1 } }
        ]);
        break;

      case 'products':
        reportData = await Order.aggregate([
          { $match: matchStage },
          { $unwind: '$items' },
          {
            $group: {
              _id: '$items.product',
              totalQuantity: { $sum: '$items.quantity' },
              totalRevenue: { $sum: '$items.subtotal' },
              orderCount: { $sum: 1 }
            }
          },
          {
            $lookup: {
              from: 'products',
              localField: '_id',
              foreignField: '_id',
              as: 'productInfo'
            }
          },
          { $unwind: '$productInfo' },
          {
            $project: {
              productName: '$productInfo.name',
              category: '$productInfo.category',
              totalQuantity: 1,
              totalRevenue: 1,
              orderCount: 1
            }
          },
          { $sort: { totalRevenue: -1 } }
        ]);
        break;

      default:
        // Overview report
        const [orderStats, userStats, productStats] = await Promise.all([
          Order.aggregate([
            { $match: matchStage },
            {
              $group: {
                _id: '$status',
                count: { $sum: 1 },
                totalAmount: { $sum: '$totalAmount' }
              }
            }
          ]),
          User.aggregate([
            { $match: matchStage },
            {
              $group: {
                _id: '$role',
                count: { $sum: 1 }
              }
            }
          ]),
          Product.aggregate([
            { $match: matchStage },
            {
              $group: {
                _id: '$category',
                count: { $sum: 1 },
                avgPrice: { $avg: '$price' }
              }
            }
          ])
        ]);

        reportData = {
          orderStats,
          userStats,
          productStats
        };
    }

    sendResponse(res, 200, 'Report generated successfully', {
      type,
      period: { startDate, endDate },
      data: reportData
    });

  } catch (error) {
    next(error);
  }
};

// Delete user (soft delete)
export const deleteUser = async (req, res, next) => {
  try {
    const { userId } = req.params;

    // Don't allow deletion of admin users
    const user = await User.findById(userId);
    if (!user) {
      return sendResponse(res, 404, 'User not found');
    }

    if (user.role === 'admin') {
      return sendResponse(res, 400, 'Cannot delete admin users');
    }

    // Soft delete by deactivating
    user.isActive = false;
    await user.save();

    sendResponse(res, 200, 'User deleted successfully');

  } catch (error) {
    next(error);
  }
};

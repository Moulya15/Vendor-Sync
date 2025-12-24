// import express from 'express';
// import {
//   getDashboard,
//   getUsers,
//   getPendingVendors,
//   updateVendorApproval,
//   toggleUserStatus,
//   getAllOrders,
//   getReports,
//   deleteUser
// } from '../controllers/adminController.js';
// import { protect, authorize } from '../middleware/authMiddleware.js';
// import { 
//   validatePagination,
//   validateSearch,
//   validateObjectId
// } from '../middleware/validateMiddleware.js';

// const router = express.Router();

// // All routes require admin authentication
// router.use(protect);
// router.use(authorize('admin'));

// // Dashboard
// router.get('/dashboard', getDashboard);

// // User management
// router.get('/users', validatePagination, validateSearch, getUsers);
// router.get('/vendors/pending', validatePagination, getPendingVendors);
// router.put('/vendors/:vendorId/approval', 
//   validateObjectId('vendorId'), 
//   updateVendorApproval
// );
// router.put('/users/:userId/toggle-status', 
//   validateObjectId('userId'), 
//   toggleUserStatus
// );
// router.delete('/users/:userId', 
//   validateObjectId('userId'), 
//   deleteUser
// );

// // Order management
// router.get('/orders', validatePagination, getAllOrders);

// // Reports and analytics
// router.get('/reports', getReports);

// export default router;









import express from 'express';

import {
  getDashboard,
  getUsers,
  getPendingVendors,
  updateVendorApproval,
  toggleUserStatus,
  getAllOrders,
  getReports,
  deleteUser,
} from '../controllers/adminController.js';

import { protect, authorize } from '../middleware/authMiddleware.js';

import {
  validatePagination,
  validateSearch,
  validateObjectId,
} from '../middleware/validateMiddleware.js';

const router = express.Router();

// Protect all routes and authorize only admin role
router.use(protect);
router.use(authorize('admin'));

// Admin dashboard route
router.get('/dashboard', getDashboard);

// User management routes
router.get('/users', validatePagination, validateSearch, getUsers);
router.get('/vendors/pending', validatePagination, getPendingVendors);
router.put('/vendors/:vendorId/approval', validateObjectId('vendorId'), updateVendorApproval);
router.put('/users/:userId/toggle-status', validateObjectId('userId'), toggleUserStatus);
router.delete('/users/:userId', validateObjectId('userId'), deleteUser);

// Order management route
router.get('/orders', validatePagination, getAllOrders);

// Reports and analytics route
router.get('/reports', getReports);

export default router;

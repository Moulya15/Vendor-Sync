import express from 'express';
import {
  getDashboard,
  browseVendors,
  getVendorProducts,
  getOrders,
  getOrderDetails,
  cancelOrder,
  uploadOrderDocuments
} from '../controllers/customerController.js';
import { protect, authorize } from '../middleware/authMiddleware.js';
import { checkOrderAccess } from '../middleware/roleMiddleware.js';
import { 
  validatePagination, 
  validateSearch,
  validateObjectId,
  validateCancelOrder,
  validateDocumentUpload
} from '../middleware/validateMiddleware.js';
import { uploadDocument } from '../utils/uploadUtils.js';

const router = express.Router();

// All routes require customer authentication
router.use(protect);
router.use(authorize('customer'));

// Dashboard
router.get('/dashboard', getDashboard);

// Vendor browsing
router.get('/vendors', validatePagination, validateSearch, browseVendors);
router.get('/vendors/:vendorId/products', 
  validateObjectId('vendorId'), 
  validatePagination, 
  validateSearch, 
  getVendorProducts
);

// Orders
router.get('/orders', validatePagination, getOrders);
router.get('/orders/:orderId', 
  validateObjectId('orderId'), 
  checkOrderAccess, 
  getOrderDetails
);

router.put('/orders/:orderId/cancel', 
  validateObjectId('orderId'),
  validateCancelOrder,
  checkOrderAccess,
  cancelOrder
);

// Document uploads
router.post('/orders/:orderId/documents',
  validateObjectId('orderId'),
  uploadDocument,
  validateDocumentUpload,
  uploadOrderDocuments
);

export default router;
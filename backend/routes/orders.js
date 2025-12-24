import express from 'express';
import {
  placeOrder,
  getOrderById,
  updateOrderStatus,
  cancelOrder,
  uploadOrderDocuments,
  getOrderStatistics
} from '../controllers/orderController.js';
import { protect, optionalAuth } from '../middleware/authMiddleware.js';
import { checkOrderAccess } from '../middleware/roleMiddleware.js';
import {
  validatePlaceOrder,
  validateObjectId,
  validateUpdateOrderStatus,
  validateCancelOrder,
  validateDocumentUpload
} from '../middleware/validateMiddleware.js';
import { uploadDocument } from '../utils/uploadUtils.js';

const router = express.Router();

// Place order (customers only)
router.post('/', protect, validatePlaceOrder, placeOrder);

// Get order statistics
router.get('/statistics', protect, getOrderStatistics);

// Get specific order
router.get('/:orderId', 
  protect,
  validateObjectId('orderId'),
  checkOrderAccess,
  getOrderById
);

// Update order status (vendors and admin)
router.put('/:orderId/status',
  protect,
  validateObjectId('orderId'),
  validateUpdateOrderStatus,
  checkOrderAccess,
  updateOrderStatus
);

// Cancel order (customers)
router.put('/:orderId/cancel',
  protect,
  validateObjectId('orderId'),
  validateCancelOrder,
  checkOrderAccess,
  cancelOrder
);

// Upload documents
router.post('/:orderId/documents',
  protect,
  validateObjectId('orderId'),
  uploadDocument,
  validateDocumentUpload,
  checkOrderAccess,
  uploadOrderDocuments
);

export default router;
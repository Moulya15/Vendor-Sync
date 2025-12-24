import express from 'express';
import {
  getDashboard,
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
  getOrders,
  updateOrderStatus,
  verifyDocument
} from '../controllers/vendorController.js';
import { protect, authorize, checkVendorApproval } from '../middleware/authMiddleware.js';
import { checkOrderAccess } from '../middleware/roleMiddleware.js';
import { 
  validateProduct,
  validatePagination,
  validateSearch,
  validateObjectId,
  validateUpdateOrderStatus
} from '../middleware/validateMiddleware.js';
import { uploadProductImages } from '../utils/uploadUtils.js';

const router = express.Router();

// All routes require vendor authentication and approval
router.use(protect);
router.use(authorize('vendor'));
router.use(checkVendorApproval);

// Dashboard
router.get('/dashboard', getDashboard);

// Product management
router.get('/products', validatePagination, validateSearch, getProducts);
router.post('/products', uploadProductImages, validateProduct, addProduct);
router.put('/products/:productId', 
  validateObjectId('productId'),
  uploadProductImages,
  validateProduct,
  updateProduct
);
router.delete('/products/:productId', 
  validateObjectId('productId'), 
  deleteProduct
);

// Order management
router.get('/orders', validatePagination, getOrders);
router.put('/orders/:orderId/status',
  validateObjectId('orderId'),
  validateUpdateOrderStatus,
  checkOrderAccess,
  updateOrderStatus
);

// Document verification
router.put('/orders/:orderId/documents/:documentId/verify',
  validateObjectId('orderId'),
  validateObjectId('documentId'),
  checkOrderAccess,
  verifyDocument
);

export default router;
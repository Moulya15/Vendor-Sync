import { body, param, query } from 'express-validator';

// User validation rules
export const validateRegister = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Name is required')
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2 and 50 characters'),
    
  body('email')
    .isEmail()
    .withMessage('Please provide a valid email')
    .normalizeEmail(),
    
  body('password')
    .isLength({ min: 6 })
    .withMessage('Password must be at least 6 characters long')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage('Password must contain at least one uppercase letter, one lowercase letter, and one number'),
    
  body('role')
    .optional()
    .isIn(['customer', 'vendor'])
    .withMessage('Role must be either customer or vendor'),
    
  body('phone')
    .optional()
    .isMobilePhone('en-IN')
    .withMessage('Please provide a valid Indian phone number'),
    
  // Vendor specific validations
  body('businessName')
    .if(body('role').equals('vendor'))
    .notEmpty()
    .withMessage('Business name is required for vendors'),
    
  body('category')
    .if(body('role').equals('vendor'))
    .isIn(['pharmacy', 'grocery', 'restaurant', 'electronics', 'clothing', 'other'])
    .withMessage('Please select a valid category')
];

export const validateLogin = [
  body('email')
    .isEmail()
    .withMessage('Please provide a valid email')
    .normalizeEmail(),
    
  body('password')
    .notEmpty()
    .withMessage('Password is required')
];

export const validateUpdateProfile = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Name must be between 2 and 50 characters'),
    
  body('phone')
    .optional()
    .isMobilePhone('en-IN')
    .withMessage('Please provide a valid Indian phone number'),
    
  body('address.street')
    .optional()
    .trim()
    .isLength({ max: 100 })
    .withMessage('Street address must not exceed 100 characters'),
    
  body('address.city')
    .optional()
    .trim()
    .isLength({ max: 50 })
    .withMessage('City name must not exceed 50 characters'),
    
  body('address.state')
    .optional()
    .trim()
    .isLength({ max: 50 })
    .withMessage('State name must not exceed 50 characters'),
    
  body('address.zipCode')
    .optional()
    .matches(/^\d{6}$/)
    .withMessage('Please provide a valid 6-digit ZIP code')
];

export const validateChangePassword = [
  body('currentPassword')
    .notEmpty()
    .withMessage('Current password is required'),
    
  body('newPassword')
    .isLength({ min: 6 })
    .withMessage('New password must be at least 6 characters long')
    .matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/)
    .withMessage('New password must contain at least one uppercase letter, one lowercase letter, and one number'),
    
  body('confirmPassword')
    .custom((value, { req }) => {
      if (value !== req.body.newPassword) {
        throw new Error('Password confirmation does not match new password');
      }
      return true;
    })
];

// Product validation rules
export const validateProduct = [
  body('name')
    .trim()
    .notEmpty()
    .withMessage('Product name is required')
    .isLength({ min: 2, max: 100 })
    .withMessage('Product name must be between 2 and 100 characters'),
    
  body('description')
    .trim()
    .notEmpty()
    .withMessage('Product description is required')
    .isLength({ max: 1000 })
    .withMessage('Description must not exceed 1000 characters'),
    
  body('price')
    .isFloat({ min: 0.01 })
    .withMessage('Price must be a positive number'),
    
  body('category')
    .isIn(['pharmacy', 'grocery', 'restaurant', 'electronics', 'clothing', 'other'])
    .withMessage('Please select a valid category'),
    
  body('stock')
    .isInt({ min: 0 })
    .withMessage('Stock must be a non-negative integer'),
    
  body('expiryDate')
    .optional()
    .isISO8601()
    .withMessage('Please provide a valid expiry date'),
    
  body('requiresPrescription')
    .optional()
    .isBoolean()
    .withMessage('Requires prescription must be true or false'),
    
  body('specifications.weight')
    .optional()
    .trim()
    .isLength({ max: 50 })
    .withMessage('Weight specification must not exceed 50 characters'),
    
  body('specifications.brand')
    .optional()
    .trim()
    .isLength({ max: 50 })
    .withMessage('Brand name must not exceed 50 characters')
];

// Order validation rules
export const validatePlaceOrder = [
  body('vendorId')
    .isMongoId()
    .withMessage('Valid vendor ID is required'),
    
  body('items')
    .isArray({ min: 1 })
    .withMessage('At least one item is required'),
    
  body('items.*.productId')
    .isMongoId()
    .withMessage('Valid product ID is required for each item'),
    
  body('items.*.quantity')
    .isInt({ min: 1 })
    .withMessage('Quantity must be a positive integer'),
    
  body('scheduledPickupTime')
    .isISO8601()
    .withMessage('Valid pickup time is required')
    .custom((value) => {
      const pickupTime = new Date(value);
      const now = new Date();
      const oneHourLater = new Date(now.getTime() + 60 * 60 * 1000);
      
      if (pickupTime < oneHourLater) {
        throw new Error('Pickup time must be at least 1 hour from now');
      }
      return true;
    }),
    
  body('paymentMethod')
    .optional()
    .isIn(['cash_on_pickup', 'online', 'card'])
    .withMessage('Invalid payment method'),
    
  body('pickupInstructions')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Pickup instructions must not exceed 500 characters')
];

export const validateUpdateOrderStatus = [
  body('status')
    .isIn(['pending', 'preparing', 'ready', 'picked_up', 'cancelled'])
    .withMessage('Invalid order status'),
    
  body('notes')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Notes must not exceed 500 characters')
];

export const validateCancelOrder = [
  body('reason')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Cancellation reason must not exceed 500 characters')
];

// Query validation
export const validatePagination = [
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer'),
    
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Limit must be between 1 and 100')
];

export const validateSearch = [
  query('search')
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Search query must be between 2 and 100 characters')
];

// Parameter validation
export const validateObjectId = (paramName = 'id') => [
  param(paramName)
    .isMongoId()
    .withMessage(`Valid ${paramName} is required`)
];

// File upload validation
export const validateDocumentUpload = [
  body('documentType')
    .isIn(['prescription', 'id_proof', 'age_verification', 'medical_certificate'])
    .withMessage('Invalid document type')
];

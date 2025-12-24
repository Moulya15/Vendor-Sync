// // API endpoints
// export const API_ENDPOINTS = {
//   AUTH: {
//     LOGIN: '/auth/login',
//     REGISTER: '/auth/register',
//     PROFILE: '/auth/me',
//     UPDATE_PROFILE: '/auth/profile',
//     CHANGE_PASSWORD: '/auth/change-password',
//     LOGOUT: '/auth/logout'
//   },
//   CUSTOMERS: {
//     DASHBOARD: '/customers/dashboard',
//     VENDORS: '/customers/vendors',
//     ORDERS: '/customers/orders',
//     CANCEL_ORDER: (id) => `/customers/orders/${id}/cancel`
//   },
//   VENDORS: {
//     DASHBOARD: '/vendors/dashboard',
//     PRODUCTS: '/vendors/products',
//     ORDERS: '/vendors/orders'
//   },
//   ADMIN: {
//     DASHBOARD: '/admin/dashboard',
//     USERS: '/admin/users',
//     PENDING_VENDORS: '/admin/vendors/pending',
//     ORDERS: '/admin/orders',
//     REPORTS: '/admin/reports'
//   },
//   ORDERS: {
//     PLACE: '/orders',
//     GET: '/orders',
//     STATISTICS: '/orders/statistics'
//   }
// };

// // Order status options
// export const ORDER_STATUS = {
//   PENDING: 'pending',
//   PREPARING: 'preparing',
//   READY: 'ready',
//   PICKED_UP: 'picked_up',
//   CANCELLED: 'cancelled'
// };

// export const ORDER_STATUS_LABELS = {
//   [ORDER_STATUS.PENDING]: 'Pending',
//   [ORDER_STATUS.PREPARING]: 'Preparing',
//   [ORDER_STATUS.READY]: 'Ready for Pickup',
//   [ORDER_STATUS.PICKED_UP]: 'Picked Up',
//   [ORDER_STATUS.CANCELLED]: 'Cancelled'
// };

// export const ORDER_STATUS_COLORS = {
//   [ORDER_STATUS.PENDING]: 'warning',
//   [ORDER_STATUS.PREPARING]: 'info',
//   [ORDER_STATUS.READY]: 'success',
//   [ORDER_STATUS.PICKED_UP]: 'primary',
//   [ORDER_STATUS.CANCELLED]: 'error'
// };

// // User roles
// export const USER_ROLES = {
//   CUSTOMER: 'customer',
//   VENDOR: 'vendor',
//   ADMIN: 'admin'
// };

// // Product categories
// export const PRODUCT_CATEGORIES = {
//   PHARMACY: 'pharmacy',
//   GROCERY: 'grocery',
//   RESTAURANT: 'restaurant',
//   ELECTRONICS: 'electronics',
//   CLOTHING: 'clothing',
//   OTHER: 'other'
// };

// export const CATEGORY_LABELS = {
//   [PRODUCT_CATEGORIES.PHARMACY]: 'Pharmacy',
//   [PRODUCT_CATEGORIES.GROCERY]: 'Grocery',
//   [PRODUCT_CATEGORIES.RESTAURANT]: 'Restaurant',
//   [PRODUCT_CATEGORIES.ELECTRONICS]: 'Electronics',
//   [PRODUCT_CATEGORIES.CLOTHING]: 'Clothing',
//   [PRODUCT_CATEGORIES.OTHER]: 'Other'
// };

// // Document types
// export const DOCUMENT_TYPES = {
//   PRESCRIPTION: 'prescription',
//   ID_PROOF: 'id_proof',
//   AGE_VERIFICATION: 'age_verification',
//   MEDICAL_CERTIFICATE: 'medical_certificate'
// };

// export const DOCUMENT_TYPE_LABELS = {
//   [DOCUMENT_TYPES.PRESCRIPTION]: 'Prescription',
//   [DOCUMENT_TYPES.ID_PROOF]: 'ID Proof',
//   [DOCUMENT_TYPES.AGE_VERIFICATION]: 'Age Verification',
//   [DOCUMENT_TYPES.MEDICAL_CERTIFICATE]: 'Medical Certificate'
// };

// // Payment methods
// export const PAYMENT_METHODS = {
//   CASH_ON_PICKUP: 'cash_on_pickup',
//   ONLINE: 'online',
//   CARD: 'card'
// };

// export const PAYMENT_METHOD_LABELS = {
//   [PAYMENT_METHODS.CASH_ON_PICKUP]: 'Cash on Pickup',
//   [PAYMENT_METHODS.ONLINE]: 'Online Payment',
//   [PAYMENT_METHODS.CARD]: 'Card Payment'
// };

// // File upload limits
// export const FILE_UPLOAD = {
//   MAX_SIZE: 5 * 1024 * 1024, // 5MB
//   ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'],
//   ALLOWED_DOCUMENT_TYPES: ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'],
//   MAX_PRODUCT_IMAGES: 5,
//   MAX_DOCUMENT_SIZE: 10 * 1024 * 1024 // 10MB
// };

// // Validation messages
// export const VALIDATION_MESSAGES = {
//   REQUIRED: 'This field is required',
//   EMAIL_INVALID: 'Please enter a valid email address',
//   PASSWORD_MIN: 'Password must be at least 6 characters',
//   PASSWORD_MATCH: 'Passwords do not match',
//   PHONE_INVALID: 'Please enter a valid phone number',
//   PRICE_INVALID: 'Please enter a valid price',
//   STOCK_INVALID: 'Please enter a valid stock quantity'
// };

// // Local storage keys
// export const STORAGE_KEYS = {
//   TOKEN: 'vendorsync_token',
//   USER: 'vendorsync_user',
//   CART: 'vendorsync_cart',
//   THEME: 'vendorsync_theme'
// };

// // Pagination defaults
// export const PAGINATION = {
//   DEFAULT_PAGE: 1,
//   DEFAULT_LIMIT: 20,
//   LIMITS: [10, 20, 50, 100]
// };











// // API endpoints
// export const API_ENDPOINTS = {
//   AUTH: {
//     LOGIN: '/auth/login',
//     REGISTER: '/auth/register',
//     PROFILE: '/auth/me',
//     UPDATE_PROFILE: '/auth/profile',
//     CHANGE_PASSWORD: '/auth/change-password',
//     LOGOUT: '/auth/logout',
//   },
//   CUSTOMERS: {
//     DASHBOARD: '/customers/dashboard',
//     VENDORS: '/customers/vendors',
//     ORDERS: '/customers/orders',
//     CANCEL_ORDER: (id) => `/customers/orders/${id}/cancel`,
//   },
//   VENDORS: {
//     DASHBOARD: '/vendors/dashboard',
//     PRODUCTS: '/vendors/products',
//     ORDERS: '/vendors/orders',
//   },
//   ADMIN: {
//     DASHBOARD: '/admin/dashboard',
//     USERS: '/admin/users',
//     PENDING_VENDORS: '/admin/vendors/pending',
//     ORDERS: '/admin/orders',
//     REPORTS: '/admin/reports',
//   },
//   ORDERS: {
//     PLACE: '/orders',
//     GET: '/orders',
//     STATISTICS: '/orders/statistics',
//   },
// };

// // Order status options
// export const ORDER_STATUS = {
//   PENDING: 'pending',
//   PREPARING: 'preparing',
//   READY: 'ready',
//   PICKED_UP: 'picked_up',
//   CANCELLED: 'cancelled',
// };

// export const ORDER_STATUS_LABELS = {
//   [ORDER_STATUS.PENDING]: 'Pending',
//   [ORDER_STATUS.PREPARING]: 'Preparing',
//   [ORDER_STATUS.READY]: 'Ready for Pickup',
//   [ORDER_STATUS.PICKED_UP]: 'Picked Up',
//   [ORDER_STATUS.CANCELLED]: 'Cancelled',
// };

// export const ORDER_STATUS_COLORS = {
//   [ORDER_STATUS.PENDING]: 'warning',
//   [ORDER_STATUS.PREPARING]: 'info',
//   [ORDER_STATUS.READY]: 'success',
//   [ORDER_STATUS.PICKED_UP]: 'primary',
//   [ORDER_STATUS.CANCELLED]: 'error',
// };

// // User roles
// export const USER_ROLES = {
//   CUSTOMER: 'customer',
//   VENDOR: 'vendor',
//   ADMIN: 'admin',
// };

// // Product categories
// export const PRODUCT_CATEGORIES = {
//   PHARMACY: 'pharmacy',
//   GROCERY: 'grocery',
//   RESTAURANT: 'restaurant',
//   ELECTRONICS: 'electronics',
//   CLOTHING: 'clothing',
//   OTHER: 'other',
// };

// export const CATEGORY_LABELS = {
//   [PRODUCT_CATEGORIES.PHARMACY]: 'Pharmacy',
//   [PRODUCT_CATEGORIES.GROCERY]: 'Grocery',
//   [PRODUCT_CATEGORIES.RESTAURANT]: 'Restaurant',
//   [PRODUCT_CATEGORIES.ELECTRONICS]: 'Electronics',
//   [PRODUCT_CATEGORIES.CLOTHING]: 'Clothing',
//   [PRODUCT_CATEGORIES.OTHER]: 'Other',
// };

// // Document types
// export const DOCUMENT_TYPES = {
//   PRESCRIPTION: 'prescription',
//   ID_PROOF: 'id_proof',
//   AGE_VERIFICATION: 'age_verification',
//   MEDICAL_CERTIFICATE: 'medical_certificate',
// };

// export const DOCUMENT_TYPE_LABELS = {
//   [DOCUMENT_TYPES.PRESCRIPTION]: 'Prescription',
//   [DOCUMENT_TYPES.ID_PROOF]: 'ID Proof',
//   [DOCUMENT_TYPES.AGE_VERIFICATION]: 'Age Verification',
//   [DOCUMENT_TYPES.MEDICAL_CERTIFICATE]: 'Medical Certificate',
// };

// // Payment methods
// export const PAYMENT_METHODS = {
//   CASH_ON_PICKUP: 'cash_on_pickup',
//   ONLINE: 'online',
//   CARD: 'card',
// };

// export const PAYMENT_METHOD_LABELS = {
//   [PAYMENT_METHODS.CASH_ON_PICKUP]: 'Cash on Pickup',
//   [PAYMENT_METHODS.ONLINE]: 'Online Payment',
//   [PAYMENT_METHODS.CARD]: 'Card Payment',
// };

// // File upload limits
// export const FILE_UPLOAD = {
//   MAX_SIZE: 5 * 1024 * 1024, // 5MB
//   ALLOWED_IMAGE_TYPES: ['image/jpeg', 'image/jpg', 'image/png', 'image/gif', 'image/webp'],
//   ALLOWED_DOCUMENT_TYPES: ['application/pdf', 'image/jpeg', 'image/jpg', 'image/png'],
//   MAX_PRODUCT_IMAGES: 5,
//   MAX_DOCUMENT_SIZE: 10 * 1024 * 1024, // 10MB
// };

// // Validation messages
// export const VALIDATION_MESSAGES = {
//   REQUIRED: 'This field is required',
//   EMAIL_INVALID: 'Please enter a valid email address',
//   PASSWORD_MIN: 'Password must be at least 6 characters',
//   PASSWORD_MATCH: 'Passwords do not match',
//   PHONE_INVALID: 'Please enter a valid phone number',
//   PRICE_INVALID: 'Please enter a valid price',
//   STOCK_INVALID: 'Please enter a valid stock quantity',
// };

// // Local storage keys
// export const STORAGE_KEYS = {
//   TOKEN: 'vendorsync_token',
//   USER: 'vendorsync_user',
//   CART: 'vendorsync_cart',
//   THEME: 'vendorsync_theme',
// };

// // Pagination defaults
// export const PAGINATION = {
//   DEFAULT_PAGE: 1,
//   DEFAULT_LIMIT: 20,
//   LIMITS: [10, 20, 50, 100],
// };

















export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: "/auth/login",
    REGISTER: "/auth/register",
    PROFILE: "/auth/me",
    UPDATE_PROFILE: "/auth/profile",
    CHANGE_PASSWORD: "/auth/change-password",
    LOGOUT: "/auth/logout",
  },
  CUSTOMERS: {
    DASHBOARD: "/customers/dashboard",
    VENDORS: "/customers/vendors",
    ORDERS: "/customers/orders",
    CANCEL_ORDER: (id) => `/customers/orders/${id}/cancel`,
  },
  VENDORS: {
    DASHBOARD: "/vendors/dashboard",
    PRODUCTS: "/vendors/products",
    ORDERS: "/vendors/orders",
  },
  ADMIN: {
    DASHBOARD: "/admin/dashboard",
    USERS: "/admin/users",
    PENDING_VENDORS: "/admin/vendors/pending",
    ORDERS: "/admin/orders",
    REPORTS: "/admin/reports",
  },
  ORDERS: {
    PLACE: "/orders",
    GET: "/orders",
    STATISTICS: "/orders/statistics",
  },
};

export const ORDER_STATUS = {
  PENDING: "pending",
  PREPARING: "preparing",
  READY: "ready",
  PICKED_UP: "picked_up",
  CANCELLED: "cancelled",
};

export const ORDER_STATUS_LABELS = {
  [ORDER_STATUS.PENDING]: "Pending",
  [ORDER_STATUS.PREPARING]: "Preparing",
  [ORDER_STATUS.READY]: "Ready for Pickup",
  [ORDER_STATUS.PICKED_UP]: "Picked Up",
  [ORDER_STATUS.CANCELLED]: "Cancelled",
};

export const ORDER_STATUS_COLORS = {
  [ORDER_STATUS.PENDING]: "warning",
  [ORDER_STATUS.PREPARING]: "info",
  [ORDER_STATUS.READY]: "success",
  [ORDER_STATUS.PICKED_UP]: "primary",
  [ORDER_STATUS.CANCELLED]: "error",
};

export const USER_ROLES = {
  CUSTOMER: "customer",
  VENDOR: "vendor",
  ADMIN: "admin",
};

export const PRODUCT_CATEGORIES = {
  PHARMACY: "pharmacy",
  GROCERY: "grocery",
  RESTAURANT: "restaurant",
  ELECTRONICS: "electronics",
  CLOTHING: "clothing",
  OTHER: "other",
};

export const CATEGORY_LABELS = {
  [PRODUCT_CATEGORIES.PHARMACY]: "Pharmacy",
  [PRODUCT_CATEGORIES.GROCERY]: "Grocery",
  [PRODUCT_CATEGORIES.RESTAURANT]: "Restaurant",
  [PRODUCT_CATEGORIES.ELECTRONICS]: "Electronics",
  [PRODUCT_CATEGORIES.CLOTHING]: "Clothing",
  [PRODUCT_CATEGORIES.OTHER]: "Other",
};

export const DOCUMENT_TYPES = {
  PRESCRIPTION: "prescription",
  ID_PROOF: "id_proof",
  AGE_VERIFICATION: "age_verification",
  MEDICAL_CERTIFICATE: "medical_certificate",
};

export const DOCUMENT_TYPE_LABELS = {
  [DOCUMENT_TYPES.PRESCRIPTION]: "Prescription",
  [DOCUMENT_TYPES.ID_PROOF]: "ID Proof",
  [DOCUMENT_TYPES.AGE_VERIFICATION]: "Age Verification",
  [DOCUMENT_TYPES.MEDICAL_CERTIFICATE]: "Medical Certificate",
};

export const PAYMENT_METHODS = {
  CASH_ON_PICKUP: "cash_on_pickup",
  ONLINE: "online",
  CARD: "card",
};

export const PAYMENT_METHOD_LABELS = {
  [PAYMENT_METHODS.CASH_ON_PICKUP]: "Cash on Pickup",
  [PAYMENT_METHODS.ONLINE]: "Online Payment",
  [PAYMENT_METHODS.CARD]: "Card Payment",
};

export const FILE_UPLOAD = {
  MAX_SIZE: 5 * 1024 * 1024, // 5MB
  ALLOWED_IMAGE_TYPES: ["image/jpeg", "image/jpg", "image/png", "image/gif", "image/webp"],
  ALLOWED_DOCUMENT_TYPES: ["application/pdf", "image/jpeg", "image/jpg", "image/png"],
  MAX_PRODUCT_IMAGES: 5,
  MAX_DOCUMENT_SIZE: 10 * 1024 * 1024, // 10MB
};

export const VALIDATION_MESSAGES = {
  REQUIRED: "This field is required",
  EMAIL_INVALID: "Please enter a valid email address",
  PASSWORD_MIN: "Password must be at least 6 characters",
  PASSWORD_MATCH: "Passwords do not match",
  PHONE_INVALID: "Please enter a valid 10-digit phone number",
  PRICE_INVALID: "Please enter a valid price",
  STOCK_INVALID: "Please enter a valid stock quantity",
};

export const STORAGE_KEYS = {
  TOKEN: "vendorsync_token",
  USER: "vendorsync_user",
  CART: "vendorsync_cart",
  THEME: "vendorsync_theme",
};

export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 20,
  LIMITS: [10, 20, 50, 100],
};

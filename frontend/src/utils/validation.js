// import * as yup from 'yup';

// // Common validation patterns
// const phoneRegex = /^[6-9]\d{9}$/;
// const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/;

// // User validation schemas
// export const loginSchema = yup.object({
//   email: yup
//     .string()
//     .email('Please enter a valid email address')
//     .required('Email is required'),
//   password: yup
//     .string()
//     .required('Password is required')
// });

// export const registerSchema = yup.object({
//   name: yup
//     .string()
//     .min(2, 'Name must be at least 2 characters')
//     .max(50, 'Name cannot exceed 50 characters')
//     .required('Name is required'),
//   email: yup
//     .string()
//     .email('Please enter a valid email address')
//     .required('Email is required'),
//   password: yup
//     .string()
//     .min(6, 'Password must be at least 6 characters')
//     .matches(
//       passwordRegex,
//       'Password must contain at least one uppercase letter, one lowercase letter, and one number'
//     )
//     .required('Password is required'),
//   confirmPassword: yup
//     .string()
//     .oneOf([yup.ref('password')], 'Passwords do not match')
//     .required('Please confirm your password'),
//   role: yup
//     .string()
//     .oneOf(['customer', 'vendor'], 'Please select a valid role')
//     .required('Role is required'),
//   phone: yup
//     .string()
//     .matches(phoneRegex, 'Please enter a valid 10-digit phone number'),
//   // Vendor specific fields
//   businessName: yup
//     .string()
//     .when('role', {
//       is: 'vendor',
//       then: (schema) => schema.required('Business name is required for vendors'),
//       otherwise: (schema) => schema
//     }),
//   category: yup
//     .string()
//     .when('role', {
//       is: 'vendor',
//       then: (schema) => schema
//         .oneOf(['pharmacy', 'grocery', 'restaurant', 'electronics', 'clothing', 'other'])
//         .required('Category is required for vendors'),
//       otherwise: (schema) => schema
//     })
// });

// // Profile update schema
// export const profileUpdateSchema = yup.object({
//   name: yup
//     .string()
//     .min(2, 'Name must be at least 2 characters')
//     .max(50, 'Name cannot exceed 50 characters')
//     .required('Name is required'),
//   phone: yup
//     .string()
//     .matches(phoneRegex, 'Please enter a valid 10-digit phone number'),
//   address: yup.object({
//     street: yup.string().max(100, 'Street address cannot exceed 100 characters'),
//     city: yup.string().max(50, 'City name cannot exceed 50 characters'),
//     state: yup.string().max(50, 'State name cannot exceed 50 characters'),
//     zipCode: yup
//       .string()
//       .matches(/^\d{6}$/, 'Please enter a valid 6-digit ZIP code')
//   })
// });

// // Password change schema
// export const passwordChangeSchema = yup.object({
//   currentPassword: yup
//     .string()
//     .required('Current password is required'),
//   newPassword: yup
//     .string()
//     .min(6, 'New password must be at least 6 characters')
//     .matches(
//       passwordRegex,
//       'Password must contain at least one uppercase letter, one lowercase letter, and one number'
//     )
//     .required('New password is required'),
//   confirmPassword: yup
//     .string()
//     .oneOf([yup.ref('newPassword')], 'Passwords do not match')
//     .required('Please confirm your new password')
// });

// // Product validation schema
// export const productSchema = yup.object({
//   name: yup
//     .string()
//     .min(2, 'Product name must be at least 2 characters')
//     .max(100, 'Product name cannot exceed 100 characters')
//     .required('Product name is required'),
//   description: yup
//     .string()
//     .max(1000, 'Description cannot exceed 1000 characters')
//     .required('Product description is required'),
//   price: yup
//     .number()
//     .positive('Price must be a positive number')
//     .required('Product price is required'),
//   category: yup
//     .string()
//     .oneOf(['pharmacy', 'grocery', 'restaurant', 'electronics', 'clothing', 'other'])
//     .required('Product category is required'),
//   stock: yup
//     .number()
//     .integer('Stock must be a whole number')
//     .min(0, 'Stock cannot be negative')
//     .required('Stock quantity is required'),
//   expiryDate: yup
//     .date()
//     .min(new Date(), 'Expiry date cannot be in the past'),
//   specifications: yup.object({
//     weight: yup.string().max(50, 'Weight specification cannot exceed 50 characters'),
//     brand: yup.string().max(50, 'Brand name cannot exceed 50 characters'),
//     model: yup.string().max(50, 'Model cannot exceed 50 characters'),
//     color: yup.string().max(30, 'Color cannot exceed 30 characters')
//   })
// });

// // Order placement schema
// export const orderSchema = yup.object({
//   scheduledPickupTime: yup
//     .date()
//     .min(new Date(Date.now() + 60 * 60 * 1000), 'Pickup time must be at least 1 hour from now')
//     .required('Pickup time is required'),
//   pickupInstructions: yup
//     .string()
//     .max(500, 'Pickup instructions cannot exceed 500 characters'),
//   paymentMethod: yup
//     .string()
//     .oneOf(['cash_on_pickup', 'online', 'card'])
//     .required('Payment method is required')
// });

// // Validation helper functions
// export const validateEmail = (email) => {
//   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
//   return emailRegex.test(email);
// };

// export const validatePhone = (phone) => {
//   return phoneRegex.test(phone);
// };

// export const validatePassword = (password) => {
//   return password.length >= 6 && passwordRegex.test(password);
// };

// export const validateRequired = (value) => {
//   return value !== null && value !== undefined && value !== '';
// };

// export const validateFileSize = (file, maxSize = 5 * 1024 * 1024) => {
//   return file.size <= maxSize;
// };

// export const validateFileType = (file, allowedTypes) => {
//   return allowedTypes.includes(file.type);
// };







// import * as yup from 'yup';

// const phoneRegex = /^[6-9]\d{9}$/;  // Indian phone pattern (adjust if needed)
// const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/; // at least one upper, lower, number

// export const registerSchema = yup.object({
//   name: yup.string().min(2).max(50).required('Name is required'),
//   email: yup.string().email('Invalid email').required('Email is required'),
//   password: yup
//     .string()
//     .min(6, 'Password must be at least 6 characters')
//     .matches(passwordRegex, 'Password must have uppercase, lowercase, and number')
//     .required('Password is required'),
//   confirmPassword: yup
//     .string()
//     .oneOf([yup.ref('password')], 'Passwords do not match')
//     .required('Confirm your password'),
//   role: yup.string().oneOf(['customer', 'vendor']).required('Role is required'),
//   phone: yup.string().matches(phoneRegex, 'Invalid phone').notRequired(),

//   // Vendor-specific fields
//   businessName: yup.string().when('role', {
//     is: 'vendor',
//     then: yup.string().required('Business name is required for vendors'),
//   }),
//   category: yup.string().when('role', {
//     is: 'vendor',
//     then: yup.string().required('Category is required for vendors'),
//   }),
//   // businessLicense file is validated in component (see next step)
// });











// import * as yup from 'yup';

// const phoneRegex = /^[6-9]\d{9}$/; // Indian phone number pattern (adjust if needed)
// const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/; // At least one lower, upper, and number

// export const loginSchema = yup.object({
//   email: yup
//     .string()
//     .email('Please enter a valid email address')
//     .required('Email is required'),
//   password: yup
//     .string()
//     .required('Password is required'),
// });

// export const registerSchema = yup.object({
//   name: yup
//     .string()
//     .min(2, 'Name must be at least 2 characters')
//     .max(50, 'Name cannot exceed 50 characters')
//     .required('Name is required'),
//   email: yup
//     .string()
//     .email('Please enter a valid email address')
//     .required('Email is required'),
//   password: yup
//     .string()
//     .min(6, 'Password must be at least 6 characters')
//     .matches(
//       passwordRegex,
//       'Password must contain at least one uppercase letter, one lowercase letter, and one number'
//     )
//     .required('Password is required'),
//   confirmPassword: yup
//     .string()
//     .oneOf([yup.ref('password')], 'Passwords do not match')
//     .required('Please confirm your password'),
//   role: yup
//     .string()
//     .oneOf(['customer', 'vendor'], 'Please select a valid role')
//     .required('Role is required'),
//   phone: yup
//     .string()
//     .matches(phoneRegex, 'Please enter a valid 10-digit phone number')
//     .notRequired(),

//   // Vendor-specific fields
//   businessName: yup.string().when('role', {
//     is: 'vendor',
//     then: yup.string().required('Business name is required for vendors'),
//   }),
//   category: yup.string().when('role', {
//     is: 'vendor',
//     then: yup.string().required('Category is required for vendors'),
//   }),
// });
















// import * as yup from 'yup';

// const phoneRegex = /^[6-9]\d{9}$/; // Indian phone number pattern

// const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/; // At least one lowercase, uppercase, number

// export const loginSchema = yup.object({
//   email: yup
//     .string()
//     .email('Please enter a valid email address')
//     .required('Email is required'),
//   password: yup.string().required('Password is required'),
// });

// export const registerSchema = yup.object({
//   name: yup
//     .string()
//     .min(2, 'Name must be at least 2 characters')
//     .max(50, 'Name cannot exceed 50 characters')
//     .required('Name is required'),
//   email: yup
//     .string()
//     .email('Please enter a valid email address')
//     .required('Email is required'),
//   password: yup
//     .string()
//     .min(6, 'Password must be at least 6 characters')
//     .matches(
//       passwordRegex,
//       'Password must contain at least one uppercase letter, one lowercase letter, and one number'
//     )
//     .required('Password is required'),
//   confirmPassword: yup
//     .string()
//     .oneOf([yup.ref('password')], 'Passwords do not match')
//     .required('Please confirm your password'),
//   role: yup
//     .string()
//     .oneOf(['customer', 'vendor'], 'Please select a valid role')
//     .required('Role is required'),
//   phone: yup
//     .string()
//     .matches(phoneRegex, 'Please enter a valid 10-digit phone number')
//     .notRequired(),
//   // Vendor-specific fields
//   businessName: yup.string().when('role', {
//     is: 'vendor',
//     then: yup.string().required('Business name is required for vendors'),
//   }),
//   category: yup.string().when('role', {
//     is: 'vendor',
//     then: yup.string().required('Category is required for vendors'),
//   }),
// });

























// import * as yup from "yup";

// const phoneRegex = /^[6-9]\d{9}$/; // Indian phone pattern
// const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/; // Contains lowercase, uppercase, and digit

// // Login Validation Schema
// export const loginSchema = yup.object({
//   email: yup.string().email("Please enter a valid email address").required("Email is required"),
//   password: yup.string().required("Password is required"),
// });

// // Registration Validation Schema
// export const registerSchema = yup.object({
//   name: yup.string().min(2, "Name must be at least 2 characters").max(50, "Name cannot exceed 50 characters").required("Name is required"),
//   email: yup.string().email("Please enter a valid email address").required("Email is required"),
//   password: yup
//     .string()
//     .min(6, "Password must be at least 6 characters")
//     .matches(passwordRegex, "Password must contain at least one uppercase letter, one lowercase letter, and one number")
//     .required("Password is required"),
//   confirmPassword: yup.string().oneOf([yup.ref("password")], "Passwords do not match").required("Please confirm your password"),
//   role: yup.string().oneOf(["customer", "vendor"], "Please select a valid role").required("Role is required"),
//   phone: yup.string().matches(phoneRegex, "Please enter a valid 10-digit phone number").notRequired(),
//   businessName: yup.string().when("role", {
//     is: "vendor",
//     then: yup.string().required("Business name is required for vendors"),
//     otherwise: yup.string().notRequired(),
//   }),
//   category: yup.string().when("role", {
//     is: "vendor",
//     then: yup
//       .string()
//       .oneOf(["pharmacy", "grocery", "restaurant", "electronics", "clothing", "other"], "Select a valid category")
//       .required("Category is required for vendors"),
//     otherwise: yup.string().notRequired(),
//   }),
// });








// import * as yup from 'yup';

// const phoneRegex = /^[6-9]\d{9}$/;
// const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/;

// // ---- LOGIN SCHEMA ----
// export const loginSchema = yup.object({
//   email: yup.string().email('Please enter a valid email address').required('Email is required'),
//   password: yup.string().required('Password is required'),
// });

// // ---- REGISTER SCHEMA ----
// export const registerSchema = yup.object({
//   name: yup
//     .string()
//     .min(2, 'Name must be at least 2 characters')
//     .max(50, 'Name cannot exceed 50 characters')
//     .required('Name is required'),
//   email: yup
//     .string()
//     .email('Please enter a valid email address')
//     .required('Email is required'),
//   password: yup
//     .string()
//     .min(6, 'Password must be at least 6 characters')
//     .matches(
//       passwordRegex,
//       'Password must contain at least one uppercase letter, one lowercase letter, and one number'
//     )
//     .required('Password is required'),
//   confirmPassword: yup
//     .string()
//     .oneOf([yup.ref('password')], 'Passwords do not match')
//     .required('Please confirm your password'),
//   role: yup
//     .string()
//     .oneOf(['customer', 'vendor'], 'Please select a valid role')
//     .required('Role is required'),
//   phone: yup
//     .string()
//     .matches(phoneRegex, 'Please enter a valid 10-digit phone number')
//     .notRequired(),
//   businessName: yup.string().when('role', {
//     is: 'vendor',
//     then: yup.string().required('Business name is required for vendors'),
//     // Do NOT use (schema)=>schema!
//     otherwise: yup.string().notRequired(),
//   }),
//   category: yup.string().when('role', {
//     is: 'vendor',
//     then: yup.string()
//       .oneOf(['pharmacy', 'grocery', 'restaurant', 'electronics', 'clothing', 'other'], 'Select a valid category')
//       .required('Category is required for vendors'),
//     otherwise: yup.string().notRequired(),
//   }),
// });














import * as yup from 'yup';

const phoneRegex = /^[6-9]\d{9}$/;
const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/;

// ---- LOGIN SCHEMA ----
export const loginSchema = yup.object({
  email: yup
    .string()
    .email('Please enter a valid email address')
    .required('Email is required'),

  password: yup.string().required('Password is required'),
});

// ---- REGISTER SCHEMA ----
export const registerSchema = yup.object({
  name: yup
    .string()
    .min(2, 'Name must be at least 2 characters')
    .max(50, 'Name cannot exceed 50 characters')
    .required('Name is required'),

  email: yup
    .string()
    .email('Please enter a valid email address')
    .required('Email is required'),

  password: yup
    .string()
    .min(6, 'Password must be at least 6 characters')
    .matches(
      passwordRegex,
      'Password must contain at least one uppercase letter, one lowercase letter, and one number'
    )
    .required('Password is required'),

  confirmPassword: yup
    .string()
    .oneOf([yup.ref('password')], 'Passwords do not match')
    .required('Please confirm your password'),

  role: yup
    .string()
    .oneOf(['customer', 'vendor'], 'Please select a valid role')
    .required('Role is required'),

  phone: yup
    .string()
    .nullable()
    .notRequired()
    .matches(phoneRegex, 'Please enter a valid 10-digit phone number'),

  businessName: yup.string().when('role', {
    is: 'vendor',
    then: (schema) => schema.required('Business name is required for vendors'),
    otherwise: (schema) => schema.notRequired(),
  }),

  category: yup.string().when('role', {
    is: 'vendor',
    then: (schema) =>
      schema
        .oneOf(
          ['pharmacy', 'grocery', 'restaurant', 'electronics', 'clothing', 'other'],
          'Select a valid category'
        )
        .required('Category is required for vendors'),
    otherwise: (schema) => schema.notRequired(),
  }),
});

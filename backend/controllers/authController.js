// import User from '../models/User.js';
// import jwt from 'jsonwebtoken';
// import { validationResult } from 'express-validator';
// import { sendResponse } from '../utils/responseUtils.js';

// // Generate JWT Token
// const generateToken = (userId) => {
//   return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
//     expiresIn: process.env.JWT_EXPIRE || '7d'
//   });
// };

// // Register user
// export const register = async (req, res, next) => {
//   try {
//     // Check validation errors
//     const errors = validationResult(req);
//     if (!errors.isEmpty()) {
//       return sendResponse(res, 400, 'Validation failed', null, errors.array());
//     }

//     const { name, email, password, role, phone, address, businessName, category } = req.body;

//     // Check if user already exists
//     const existingUser = await User.findOne({ email });
//     if (existingUser) {
//       return sendResponse(res, 400, 'User already exists with this email');
//     }

//     // Create user data
//     const userData = {
//       name,
//       email,
//       password,
//       role: role || 'customer',
//       phone,
//       address
//     };

//     // Add vendor specific fields
//     if (userData.role === 'vendor') {
//       userData.businessName = businessName;
//       userData.category = category;
      
//       // Handle business license upload
//       if (req.file) {
//         userData.businessLicense = req.file.path;
//       }
//     }

//     // Create user
//     const user = await User.create(userData);

//     // Generate token
//     const token = generateToken(user._id);

//     // Update last login
//     user.lastLogin = new Date();
//     await user.save();

//     sendResponse(res, 201, 'User registered successfully', {
//       user,
//       token
//     });

//   } catch (error) {
//     next(error);
//   }
// };

// // Login user
// export const login = async (req, res, next) => {
//   try {
//     // Check validation errors
//     const errors = validationResult(req);
//     if (!errors.isEmpty()) {
//       return sendResponse(res, 400, 'Validation failed', null, errors.array());
//     }

//     const { email, password } = req.body;

//     // Check if user exists and include password for comparison
//     const user = await User.findOne({ email }).select('+password');
//     if (!user) {
//       return sendResponse(res, 401, 'Invalid credentials');
//     }

//     // Check if user is active
//     if (!user.isActive) {
//       return sendResponse(res, 401, 'Account is deactivated. Please contact support.');
//     }

//     // Check password
//     const isPasswordValid = await user.comparePassword(password);
//     if (!isPasswordValid) {
//       return sendResponse(res, 401, 'Invalid credentials');
//     }

//     // Check if vendor is approved
//     if (user.role === 'vendor' && !user.isApproved) {
//       return sendResponse(res, 401, 'Vendor account is pending approval. Please wait for admin approval.');
//     }

//     // Generate token
//     const token = generateToken(user._id);

//     // Update last login
//     user.lastLogin = new Date();
//     await user.save();

//     // Remove password from response
//     user.password = undefined;

//     sendResponse(res, 200, 'Login successful', {
//       user,
//       token
//     });

//   } catch (error) {
//     next(error);
//   }
// };






















import User from '../models/User.js';
import jwt from 'jsonwebtoken';
import { validationResult } from 'express-validator';
import { sendResponse } from '../utils/responseUtils.js';

// Generate JWT Token
const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRE || '7d'
  });
};

// Register user
// export const register = async (req, res, next) => {
//   console.log('Received file:', req.file);

//   try {
//     const errors = validationResult(req);
//     if (!errors.isEmpty()) {
//       return sendResponse(res, 400, 'Validation failed', null, errors.array());
//     }
    
//     const { name, email, password, role, phone, address, businessName, category } = req.body;

//     const existingUser = await User.findOne({ email });
//     if (existingUser) {
//       return sendResponse(res, 400, 'User already exists with this email');
//     }

//     const userData = {
//       name,
//       email,
//       password,
//       role: role || 'customer',
//       phone,
//       address
//     };

//     if (userData.role === 'vendor') {
//       userData.businessName = businessName;
//       userData.category = category;
//       if (req.file) {
//         userData.businessLicense = req.file.path;
//       }
//     }

//     const user = await User.create(userData);

//     const token = generateToken(user._id);

//     user.lastLogin = new Date();
//     await user.save();

//     sendResponse(res, 201, 'User registered successfully', {
//       user,
//       token
//     });

//   } catch (error) {
//     next(error);
//   }
// };











// Register User
export const register = async (req, res, next) => {
  console.log('Received file:', req.file); // Debug uploaded file

  try {
    // Validate request body
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return sendResponse(res, 400, 'Validation failed', null, errors.array());
    }

    const { name, email, password, role, phone, address, businessName, category } = req.body;

    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return sendResponse(res, 400, 'User already exists with this email');
    }

    const userData = {
      name,
      email,
      password,
      role: role || 'customer',
      phone,
      address,
    };

    if (userData.role === 'vendor') {
      userData.businessName = businessName;
      userData.category = category;

      // Require uploaded license file
      if (!req.file) {
        return sendResponse(res, 400, 'Business license is required for vendors.');
      }

      // Save license file path
      userData.businessLicense = req.file.path;
    }

    // Create user document
    const user = await User.create(userData);

    // Generate token
    const token = generateToken(user._id);

    // Update last login timestamp
    user.lastLogin = new Date();
    await user.save();

    // Hide password in response
    user.password = undefined;

    sendResponse(res, 201, 'User registered successfully', { user, token });

  } catch (error) {
    next(error);
  }
};


// Login user
export const login = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return sendResponse(res, 400, 'Validation failed', null, errors.array());
    }

    const { email, password } = req.body;

    console.log('Login attempt for:', email);

    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      console.log('User not found');
      return sendResponse(res, 401, 'Invalid credentials');
    }

    if (!user.isActive) {
      console.log('User account deactivated');
      return sendResponse(res, 401, 'Account is deactivated. Please contact support.');
    }

    const isPasswordValid = await user.comparePassword(password);
    console.log('Password valid:', isPasswordValid);

    if (!isPasswordValid) {
      return sendResponse(res, 401, 'Invalid credentials');
    }

    if (user.role === 'vendor' && !user.isApproved) {
      return sendResponse(res, 401, 'Vendor account is pending approval. Please wait for admin approval.');
    }

    const token = generateToken(user._id);

    user.lastLogin = new Date();
    await user.save();

    user.password = undefined;

    return sendResponse(res, 200, 'Login successful', {
      user,
      token
    });

  } catch (error) {
    next(error);
  }
};

// Other controller methods unchanged (getMe, updateProfile, changePassword, logout)...


// Get current user
export const getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id);
    
    if (!user) {
      return sendResponse(res, 404, 'User not found');
    }

    sendResponse(res, 200, 'User profile retrieved successfully', { user });

  } catch (error) {
    next(error);
  }
};

// Update user profile
export const updateProfile = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return sendResponse(res, 400, 'Validation failed', null, errors.array());
    }

    const { name, phone, address } = req.body;
    
    const updateData = {
      name,
      phone,
      address
    };

    // Handle profile image upload
    if (req.file) {
      updateData.profileImage = req.file.path;
    }

    const user = await User.findByIdAndUpdate(
      req.user.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!user) {
      return sendResponse(res, 404, 'User not found');
    }

    sendResponse(res, 200, 'Profile updated successfully', { user });

  } catch (error) {
    next(error);
  }
};

// Change password
export const changePassword = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return sendResponse(res, 400, 'Validation failed', null, errors.array());
    }

    const { currentPassword, newPassword } = req.body;

    // Get user with password
    const user = await User.findById(req.user.id).select('+password');
    
    if (!user) {
      return sendResponse(res, 404, 'User not found');
    }

    // Verify current password
    const isCurrentPasswordValid = await user.comparePassword(currentPassword);
    if (!isCurrentPasswordValid) {
      return sendResponse(res, 400, 'Current password is incorrect');
    }

    // Update password
    user.password = newPassword;
    await user.save();

    sendResponse(res, 200, 'Password changed successfully');

  } catch (error) {
    next(error);
  }
};

// Logout (client-side token removal mainly, server-side cleanup if needed)
export const logout = async (req, res) => {
  sendResponse(res, 200, 'Logout successful');
};

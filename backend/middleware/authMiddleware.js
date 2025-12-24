// import jwt from 'jsonwebtoken';
// import User from '../models/User.js';
// import { sendResponse } from '../utils/responseUtils.js';

// // Protect routes - verify JWT token
// export const protect = async (req, res, next) => {
//   try {
//     let token;

//     // Get token from header
//     if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
//       token = req.headers.authorization.split(' ')[1];
//     }

//     // Make sure token exists
//     if (!token) {
//       return sendResponse(res, 401, 'Access denied. No token provided.');
//     }

//     try {
//       // Verify token
//       const decoded = jwt.verify(token, process.env.JWT_SECRET);

//       // Get user from token
//       const user = await User.findById(decoded.id).select('-password');

//       if (!user) {
//         return sendResponse(res, 401, 'Token is not valid. User not found.');
//       }

//       // Check if user is active
//       if (!user.isActive) {
//         return sendResponse(res, 401, 'Account is deactivated. Please contact support.');
//       }

//       req.user = user;
//       next();
//     } catch (error) {
//       return sendResponse(res, 401, 'Token is not valid.');
//     }
//   } catch (error) {
//     console.error('Auth middleware error:', error);
//     return sendResponse(res, 500, 'Server error in authentication');
//   }
// };

// // Grant access to specific roles
// export const authorize = (...roles) => {
//   return (req, res, next) => {
//     if (!req.user) {
//       return sendResponse(res, 401, 'Access denied. User not authenticated.');
//     }

//     if (!roles.includes(req.user.role)) {
//       return sendResponse(res, 403, `Access denied. ${req.user.role} role is not authorized to access this route.`);
//     }

//     next();
//   };
// };

// // Optional auth - doesn't fail if no token
// export const optionalAuth = async (req, res, next) => {
//   try {
//     let token;

//     if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
//       token = req.headers.authorization.split(' ')[1];
//     }

//     if (token) {
//       try {
//         const decoded = jwt.verify(token, process.env.JWT_SECRET);
//         const user = await User.findById(decoded.id).select('-password');
        
//         if (user && user.isActive) {
//           req.user = user;
//         }
//       } catch (error) {
//         // Token is invalid, but we continue without user
//         console.log('Optional auth: Invalid token, continuing without user');
//       }
//     }

//     next();
//   } catch (error) {
//     next();
//   }
// };

// // Check if vendor is approved
// export const checkVendorApproval = async (req, res, next) => {
//   try {
//     if (req.user.role === 'vendor' && !req.user.isApproved) {
//       return sendResponse(res, 403, 'Vendor account is not approved yet. Please wait for admin approval.');
//     }
//     next();
//   } catch (error) {
//     next(error);
//   }
// };













// import jwt from 'jsonwebtoken';
// import User from '../models/User.js';
// import { sendResponse } from '../utils/responseUtils.js';

// // Protect routes - verify JWT token and user status
// export const protect = async (req, res, next) => {
//   let token;

//   try {
//     if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
//       token = req.headers.authorization.split(' ')[1];

//       if (!token) {
//         return sendResponse(res, 401, 'Access denied. No token provided.');
//       }

//       // Verify token
//       const decoded = jwt.verify(token, process.env.JWT_SECRET);

//       // Get user from token, exclude password
//       const user = await User.findById(decoded.id).select('-password');

//       if (!user) {
//         return sendResponse(res, 401, 'Token is not valid. User not found.');
//       }

//       // Check if user is active
//       if (!user.isActive) {
//         return sendResponse(res, 401, 'Account is deactivated. Please contact support.');
//       }

//       // Attach user to request
//       req.user = user;
//       next();
//     } else {
//       return sendResponse(res, 401, 'No token, authorization denied');
//     }
//   } catch (error) {
//     console.error('Auth middleware error:', error);
//     return sendResponse(res, 401, 'Token is not valid or expired.');
//   }
// };

// // Role-based authorization middleware
// export const authorize = (...roles) => {
//   return (req, res, next) => {
//     if (!req.user) {
//       return sendResponse(res, 401, 'Access denied. User not authenticated.');
//     }

//     if (!roles.includes(req.user.role)) {
//       return sendResponse(
//         res,
//         403,
//         `Access denied. ${req.user.role} role is not authorized to access this route.`
//       );
//     }

//     next();
//   };
// };

// // Optional authentication - allows unauthenticated users, but if token present validates user
// export const optionalAuth = async (req, res, next) => {
//   try {
//     let token;
//     if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
//       token = req.headers.authorization.split(' ')[1];

//       if (token) {
//         try {
//           const decoded = jwt.verify(token, process.env.JWT_SECRET);
//           const user = await User.findById(decoded.id).select('-password');
//           if (user && user.isActive) {
//             req.user = user;
//           }
//         } catch (error) {
//           // Token invalid, continue without user
//           console.log('Optional auth: Invalid token, continuing without user');
//         }
//       }
//     }
//     next();
//   } catch (error) {
//     next(error);
//   }
// };

// // Middleware to check if vendor is approved
// export const checkVendorApproval = async (req, res, next) => {
//   try {
//     if (req.user.role === 'vendor' && !req.user.isApproved) {
//       return sendResponse(res, 403, 'Vendor account is not approved yet. Please wait for admin approval.');
//     }
//     next();
//   } catch (error) {
//     next(error);
//   }
// };
















import jwt from 'jsonwebtoken';
import User from '../models/User.js';
import { sendResponse } from '../utils/responseUtils.js';

// Protect routes - verify JWT token and user status
export const protect = async (req, res, next) => {
  let token;
  try {
    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return sendResponse(res, 401, 'Access denied. No token provided.');
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Get user from token, exclude password
    const user = await User.findById(decoded.id).select('-password');

    if (!user) {
      return sendResponse(res, 401, 'Token is not valid. User not found.');
    }

    // Check if user is active
    if (!user.isActive) {
      return sendResponse(res, 401, 'Account is deactivated. Please contact support.');
    }

    req.user = user;
    next();
  } catch (error) {
    console.error('Auth middleware error:', error);
    return sendResponse(res, 401, 'Token is not valid or expired.');
  }
};

// Grant access to specific roles
export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user) {
      return sendResponse(res, 401, 'Access denied. User not authenticated.');
    }

    if (!roles.includes(req.user.role)) {
      return sendResponse(
        res,
        403,
        `Access denied. ${req.user.role} role is not authorized to access this route.`
      );
    }

    next();
  };
};

// Optional authentication - allows unauthenticated users, but if token present validates user
export const optionalAuth = async (req, res, next) => {
  try {
    let token;

    if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (token) {
      try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        const user = await User.findById(decoded.id).select('-password');
        if (user && user.isActive) {
          req.user = user;
        }
      } catch (error) {
        // Token invalid, continue without user
        console.log('Optional auth: Invalid token, continuing without user');
      }
    }

    next();
  } catch (error) {
    next(error);
  }
};

// Middleware to check if vendor is approved
export const checkVendorApproval = async (req, res, next) => {
  try {
    if (req.user.role === 'vendor' && !req.user.isApproved) {
      return sendResponse(res, 403, 'Vendor account is not approved yet. Please wait for admin approval.');
    }
    next();
  } catch (error) {
    next(error);
  }
};

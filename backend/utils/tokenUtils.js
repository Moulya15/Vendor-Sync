import jwt from 'jsonwebtoken';

// Generate JWT token
export const generateToken = (payload, expiresIn = process.env.JWT_EXPIRE || '7d') => {
  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn
  });
};

// Verify JWT token
export const verifyToken = (token) => {
  try {
    return jwt.verify(token, process.env.JWT_SECRET);
  } catch (error) {
    throw new Error('Invalid token');
  }
};

// Decode token without verification (for expired token info)
export const decodeToken = (token) => {
  return jwt.decode(token);
};

// Generate refresh token (longer expiration)
export const generateRefreshToken = (payload) => {
  return jwt.sign(payload, process.env.JWT_SECRET, {
    expiresIn: '30d'
  });
};

// Create token response object
export const createTokenResponse = (user) => {
  const payload = {
    id: user._id,
    email: user.email,
    role: user.role
  };

  const token = generateToken(payload);
  const refreshToken = generateRefreshToken({ id: user._id });

  return {
    token,
    refreshToken,
    expiresIn: process.env.JWT_EXPIRE || '7d',
    user: {
      id: user._id,
      name: user.name,
      email: user.email,
      role: user.role,
      isApproved: user.isApproved,
      isActive: user.isActive
    }
  };
};

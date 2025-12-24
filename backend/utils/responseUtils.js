// Standardized API response utility
export const sendResponse = (res, statusCode, message, data = null, errors = null) => {
  const response = {
    success: statusCode < 400,
    message,
    timestamp: new Date().toISOString()
  };

  if (data !== null) {
    response.data = data;
  }

  if (errors !== null) {
    response.errors = errors;
  }

  return res.status(statusCode).json(response);
};

// Success responses
export const sendSuccess = (res, message = 'Success', data = null) => {
  return sendResponse(res, 200, message, data);
};

export const sendCreated = (res, message = 'Created successfully', data = null) => {
  return sendResponse(res, 201, message, data);
};

// Error responses
export const sendBadRequest = (res, message = 'Bad request', errors = null) => {
  return sendResponse(res, 400, message, null, errors);
};

export const sendUnauthorized = (res, message = 'Unauthorized') => {
  return sendResponse(res, 401, message);
};

export const sendForbidden = (res, message = 'Forbidden') => {
  return sendResponse(res, 403, message);
};

export const sendNotFound = (res, message = 'Not found') => {
  return sendResponse(res, 404, message);
};

export const sendConflict = (res, message = 'Conflict') => {
  return sendResponse(res, 409, message);
};

export const sendServerError = (res, message = 'Internal server error', errors = null) => {
  return sendResponse(res, 500, message, null, errors);
};

// Paginated response
export const sendPaginatedResponse = (res, message, data, pagination) => {
  return sendResponse(res, 200, message, {
    ...data,
    pagination
  });
};

// Validation error response
export const sendValidationError = (res, errors) => {
  const formattedErrors = errors.map(error => ({
    field: error.param,
    message: error.msg,
    value: error.value
  }));

  return sendResponse(res, 400, 'Validation failed', null, formattedErrors);
};

// File upload error response
export const sendFileUploadError = (res, message = 'File upload failed') => {
  return sendResponse(res, 400, message);
};

// Database error response helper
export const handleDatabaseError = (res, error) => {
  console.error('Database error:', error);

  if (error.code === 11000) {
    // Duplicate key error
    const field = Object.keys(error.keyPattern)[0];
    return sendConflict(res, `${field} already exists`);
  }

  if (error.name === 'ValidationError') {
    // Mongoose validation error
    const errors = Object.values(error.errors).map(err => ({
      field: err.path,
      message: err.message,
      value: err.value
    }));
    return sendResponse(res, 400, 'Validation failed', null, errors);
  }

  if (error.name === 'CastError') {
    // Invalid ObjectId
    return sendBadRequest(res, 'Invalid ID format');
  }

  // Generic database error
  return sendServerError(res, 'Database operation failed');
};

// API wrapper for async functions
export const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

// Response formatter middleware
export const formatResponse = (req, res, next) => {
  const originalJson = res.json;

  res.json = function(data) {
    // If response is already in our format, send as is
    if (data && typeof data === 'object' && data.hasOwnProperty('success')) {
      return originalJson.call(this, data);
    }

    // Otherwise, format it
    const formattedResponse = {
      success: res.statusCode < 400,
      message: data?.message || 'Success',
      data: data?.data || data,
      timestamp: new Date().toISOString()
    };

    return originalJson.call(this, formattedResponse);
  };

  next();
};

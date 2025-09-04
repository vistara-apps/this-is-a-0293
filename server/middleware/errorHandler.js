export const errorHandler = (err, req, res, next) => {
  console.error('Error:', err);

  // Default error
  let error = {
    status: 500,
    message: 'Internal Server Error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  };

  // Validation errors
  if (err.name === 'ValidationError') {
    error.status = 400;
    error.message = 'Validation Error';
    error.details = err.details || err.message;
  }

  // JWT errors
  if (err.name === 'JsonWebTokenError') {
    error.status = 401;
    error.message = 'Invalid token';
  }

  if (err.name === 'TokenExpiredError') {
    error.status = 401;
    error.message = 'Token expired';
  }

  // Database errors
  if (err.code === 'SQLITE_CONSTRAINT_UNIQUE') {
    error.status = 409;
    error.message = 'Resource already exists';
  }

  if (err.code === 'SQLITE_CONSTRAINT_FOREIGNKEY') {
    error.status = 400;
    error.message = 'Invalid reference to related resource';
  }

  // File upload errors
  if (err.code === 'LIMIT_FILE_SIZE') {
    error.status = 413;
    error.message = 'File too large';
  }

  if (err.code === 'LIMIT_UNEXPECTED_FILE') {
    error.status = 400;
    error.message = 'Unexpected file field';
  }

  // OpenAI API errors
  if (err.response?.status === 429) {
    error.status = 429;
    error.message = 'Rate limit exceeded. Please try again later.';
  }

  if (err.response?.status === 401 && err.response?.data?.error?.type === 'invalid_api_key') {
    error.status = 500;
    error.message = 'AI service configuration error';
  }

  // Social media API errors
  if (err.response?.status === 400 && err.response?.data?.error?.type === 'OAuthException') {
    error.status = 401;
    error.message = 'Social media authentication failed';
  }

  // Payment errors
  if (err.type === 'StripeCardError') {
    error.status = 400;
    error.message = 'Payment failed: ' + err.message;
  }

  if (err.type === 'StripeInvalidRequestError') {
    error.status = 400;
    error.message = 'Invalid payment request';
  }

  // Custom application errors
  if (err.isOperational) {
    error.status = err.statusCode || 400;
    error.message = err.message;
  }

  res.status(error.status).json({
    error: error.message,
    timestamp: new Date().toISOString(),
    path: req.path,
    method: req.method,
    ...(error.details && { details: error.details }),
    ...(error.stack && { stack: error.stack })
  });
};

// Custom error class for operational errors
export class AppError extends Error {
  constructor(message, statusCode = 400) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true;
    
    Error.captureStackTrace(this, this.constructor);
  }
}

// Async error wrapper
export const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};

/**
 * @summary
 * Response formatting utilities.
 * Provides standardized response structures for API endpoints.
 *
 * @module utils/response
 */

/**
 * @summary
 * Success response interface
 *
 * @interface SuccessResponse
 */
export interface SuccessResponse<T> {
  success: true;
  data: T;
  metadata?: {
    page?: number;
    pageSize?: number;
    total?: number;
    timestamp: string;
  };
}

/**
 * @summary
 * Creates a standardized success response
 *
 * @function successResponse
 * @param {T} data - Response data
 * @param {object} metadata - Optional metadata
 * @returns {SuccessResponse<T>} Formatted success response
 */
export function successResponse<T>(data: T, metadata?: any): SuccessResponse<T> {
  return {
    success: true,
    data,
    metadata: {
      ...metadata,
      timestamp: new Date().toISOString(),
    },
  };
}

/**
 * @summary
 * Creates a standardized error response
 *
 * @function errorResponse
 * @param {string} message - Error message
 * @param {string} code - Error code
 * @returns {object} Formatted error response
 */
export function errorResponse(message: string, code: string = 'ERROR') {
  return {
    success: false,
    error: {
      code,
      message,
      timestamp: new Date().toISOString(),
    },
  };
}

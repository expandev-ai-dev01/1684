/**
 * @summary
 * Validation utilities.
 * Common validation functions and helpers.
 *
 * @module utils/validation
 */

/**
 * @summary
 * Validates if a value is not null or undefined
 *
 * @function validateRequired
 * @param {any} value - Value to validate
 * @param {string} fieldName - Field name for error message
 * @throws {Error} If value is null or undefined
 */
export function validateRequired(value: any, fieldName: string): void {
  if (value === null || value === undefined) {
    throw new Error(`${fieldName}Required`);
  }
}

/**
 * @summary
 * Validates if a number is positive
 *
 * @function validatePositive
 * @param {number} value - Value to validate
 * @param {string} fieldName - Field name for error message
 * @throws {Error} If value is not positive
 */
export function validatePositive(value: number, fieldName: string): void {
  if (value < 0) {
    throw new Error(`${fieldName}MustBePositive`);
  }
}

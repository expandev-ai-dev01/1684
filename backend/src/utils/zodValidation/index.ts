/**
 * @summary
 * Zod validation schemas and utilities.
 * Reusable Zod validators for common data types.
 *
 * @module utils/zodValidation
 */

import { z } from 'zod';

/**
 * @summary
 * Standard string validator
 */
export const zString = z.string().min(1);

/**
 * @summary
 * Nullable string validator
 */
export const zNullableString = (maxLength?: number) => {
  let schema = z.string();
  if (maxLength) {
    schema = schema.max(maxLength);
  }
  return schema.nullable();
};

/**
 * @summary
 * Name field validator (1-200 characters)
 */
export const zName = z.string().min(1).max(200);

/**
 * @summary
 * Description field validator (max 500 characters, nullable)
 */
export const zNullableDescription = z.string().max(500).nullable();

/**
 * @summary
 * Foreign key validator (positive integer)
 */
export const zFK = z.number().int().positive();

/**
 * @summary
 * Nullable foreign key validator
 */
export const zNullableFK = z.number().int().positive().nullable();

/**
 * @summary
 * Bit/Boolean validator (0 or 1)
 */
export const zBit = z.number().int().min(0).max(1);

/**
 * @summary
 * Date string validator (ISO format)
 */
export const zDateString = z.string().datetime();

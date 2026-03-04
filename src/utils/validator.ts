import { z } from 'zod';

export interface ValidationResult<T> {
  success: true;
  data: T;
}

export interface ValidationFailure {
  success: false;
  errors: string[];
}

export function validateOrThrow<T>(schema: z.ZodSchema<T>, data: unknown): T {
  const result = schema.safeParse(data);
  if (result.success) return result.data;
  const messages = result.error.errors.map((e) => `${e.path.join('.')}: ${e.message}`);
  throw new Error(messages.join('; '));
}

export function validate<T>(schema: z.ZodSchema<T>, data: unknown): ValidationResult<T> | ValidationFailure {
  const result = schema.safeParse(data);
  if (result.success) return { success: true, data: result.data };
  return {
    success: false,
    errors: result.error.errors.map((e) => `${e.path.join('.')}: ${e.message}`),
  };
}

import { z } from 'zod';

export const createSupportAccountSchema = z.object({
  fullName: z.string().trim().min(1, 'Name is required'),
  phone: z.string().trim().min(1, 'Phone number is required'),
  password: z.string().min(1, 'Password is required').min(10, 'Password must be at least 10 characters').max(128, 'Password must be at most 128 characters'),
});

export const updateSupportAccountSchema = z.object({
  fullName: z.string().trim().min(1, 'Name is required'),
});

export const changeSupportPasswordSchema = z.object({
  newPassword: z.string().min(1, 'New password is required').min(10, 'Password must be at least 10 characters').max(128, 'Password must be at most 128 characters'),
});

export type CreateSupportAccountValues = z.infer<typeof createSupportAccountSchema>;
export type UpdateSupportAccountValues = z.infer<typeof updateSupportAccountSchema>;
export type ChangeSupportPasswordValues = z.infer<typeof changeSupportPasswordSchema>;

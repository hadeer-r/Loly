import { z } from 'zod';

const baseSchema = z.object({
  governorate: z.string().trim().min(1, 'Governorate is required'),
  district: z.string().trim(),
  isActive: z.boolean(),
});

export const createRemoteZoneSchema = baseSchema;
export const updateRemoteZoneSchema = baseSchema;

export type CreateRemoteZoneValues = z.infer<typeof createRemoteZoneSchema>;
export type UpdateRemoteZoneValues = z.infer<typeof updateRemoteZoneSchema>;

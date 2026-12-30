import { z } from 'zod';

const feeSchema = z
  .number({ message: 'feeRequired' })
  .finite('feeRequired')
  .min(0, 'feeNonNegative')
  .refine(
    (value) => Math.abs(value * 100 - Math.round(value * 100)) < 1e-7,
    'twoDecimals',
  );

export const districtInputSchema = z.object({
  nameAr: z.string().trim().min(1, 'nameArRequired').max(200, 'nameTooLong'),
  nameEn: z.string().trim().min(1, 'nameEnRequired').max(200, 'nameTooLong'),
  shippingFee: feeSchema,
});

export const createGovernorateSchema = z.object({
  nameAr: z.string().trim().min(1, 'nameArRequired').max(200, 'nameTooLong'),
  nameEn: z.string().trim().min(1, 'nameEnRequired').max(200, 'nameTooLong'),
  isActive: z.boolean(),
  districts: z.array(districtInputSchema).min(1, 'districtRequired'),
});

export const addDistrictsSchema = z.object({
  districts: z.array(districtInputSchema).min(1, 'districtRequired'),
});

export const updateRatesSchema = z.object({
  districts: z
    .array(
      z.object({
        districtId: z.string().min(1),
        nameAr: z.string(),
        nameEn: z.string(),
        fee: feeSchema,
        isActive: z.boolean(),
      }),
    )
    .min(1, 'districtRequired'),
});

export type CreateGovernorateFormValues = z.infer<typeof createGovernorateSchema>;
export type AddDistrictsFormValues = z.infer<typeof addDistrictsSchema>;
export type UpdateRatesFormValues = z.infer<typeof updateRatesSchema>;

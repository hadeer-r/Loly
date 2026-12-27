import { z } from 'zod';

export const offerSchema = z.object({
  title: z.string().trim().min(1, 'titleRequired'),
  discountPercent: z.number()
    .int('discountWholeNumber')
    .min(1, 'discountMinimum')
    .max(100, 'discountMaximum'),
  endDate: z.string().min(1, 'endDateRequired'),
  isActive: z.boolean(),
  productIds: z.array(z.string()).min(1, 'productRequired'),
});

export type OfferFormValues = z.infer<typeof offerSchema>;

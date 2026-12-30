import { z } from 'zod';
import { DiscountType, OfferType } from '../offers.types';

const hasAtMostTwoDecimals = (value: number) =>
  Number.isFinite(value) && Math.abs(value * 100 - Math.round(value * 100)) < 1e-7;

const isValidDateInput = (value: string) => !Number.isNaN(Date.parse(value));

const dateInput = z
  .string()
  .min(1, 'startRequired')
  .refine(isValidDateInput, 'invalidDate');

export const offerPackageItemSchema = z.object({
  productId: z.string(),
  variantId: z.string().nullable(),
  quantity: z.number().nullable(),
});

export const offerSchema = z
  .object({
    type: z.nativeEnum(OfferType),
    name: z.string().trim().min(1, 'nameRequired').max(300, 'nameTooLong'),
    description: z
      .string()
      .nullable()
      .refine((value) => value === null || value.length <= 5000, 'descriptionTooLong'),
    startAt: dateInput,
    endAt: dateInput,
    isFeatured: z.boolean(),
    isActive: z.boolean(),
    discountType: z.nativeEnum(DiscountType).nullable(),
    discountValue: z.number().nullable(),
    payQuantity: z.number().nullable(),
    freeQuantity: z.number().nullable(),
    packagePrice: z.number().nullable(),
    productIds: z.array(z.string()),
    packageItems: z.array(offerPackageItemSchema),
  })
  .superRefine((values, ctx) => {
    const startMs = Date.parse(values.startAt);
    const endMs = Date.parse(values.endAt);
    if (!Number.isNaN(startMs) && !Number.isNaN(endMs) && endMs <= startMs) {
      ctx.addIssue({ code: 'custom', path: ['endAt'], message: 'endMustBeAfterStart' });
    }

    if (values.type === OfferType.ProductDiscount) {
      if (values.discountType === null) {
        ctx.addIssue({ code: 'custom', path: ['discountType'], message: 'discountTypeRequired' });
      }
      if (values.discountValue === null || !Number.isFinite(values.discountValue)) {
        ctx.addIssue({ code: 'custom', path: ['discountValue'], message: 'numberRequired' });
      } else if (!hasAtMostTwoDecimals(values.discountValue)) {
        ctx.addIssue({ code: 'custom', path: ['discountValue'], message: 'twoDecimals' });
      } else if (values.discountValue <= 0) {
        ctx.addIssue({ code: 'custom', path: ['discountValue'], message: 'discountValuePositive' });
      } else if (values.discountType === DiscountType.Percentage && values.discountValue > 100) {
        ctx.addIssue({ code: 'custom', path: ['discountValue'], message: 'percentageMaximum' });
      }
      const validProductIds = values.productIds.map((id) => id.trim()).filter((id) => id.length > 0);
      if (!validProductIds.length) {
        ctx.addIssue({ code: 'custom', path: ['productIds'], message: 'productRequired' });
      } else if (new Set(validProductIds).size !== validProductIds.length) {
        ctx.addIssue({ code: 'custom', path: ['productIds'], message: 'duplicateProduct' });
      }
    }

    if (values.type === OfferType.BuyGet) {
      if (
        values.payQuantity === null ||
        !Number.isFinite(values.payQuantity) ||
        !Number.isInteger(values.payQuantity) ||
        values.payQuantity < 2
      ) {
        ctx.addIssue({ code: 'custom', path: ['payQuantity'], message: 'payQuantityMinimum' });
      }
      if (
        values.freeQuantity === null ||
        !Number.isFinite(values.freeQuantity) ||
        !Number.isInteger(values.freeQuantity) ||
        values.freeQuantity < 1
      ) {
        ctx.addIssue({ code: 'custom', path: ['freeQuantity'], message: 'freeQuantityMinimum' });
      } else if (
        values.payQuantity !== null &&
        Number.isFinite(values.payQuantity) &&
        values.freeQuantity >= values.payQuantity
      ) {
        ctx.addIssue({ code: 'custom', path: ['freeQuantity'], message: 'freeQuantityBelowPay' });
      }
      const validProductIds = values.productIds.map((id) => id.trim()).filter((id) => id.length > 0);
      if (!validProductIds.length) {
        ctx.addIssue({ code: 'custom', path: ['productIds'], message: 'productRequired' });
      } else if (new Set(validProductIds).size !== validProductIds.length) {
        ctx.addIssue({ code: 'custom', path: ['productIds'], message: 'duplicateProduct' });
      }
    }

    if (values.type === OfferType.PackagePrice) {
      if (values.packagePrice === null || !Number.isFinite(values.packagePrice)) {
        ctx.addIssue({ code: 'custom', path: ['packagePrice'], message: 'numberRequired' });
      } else if (!hasAtMostTwoDecimals(values.packagePrice)) {
        ctx.addIssue({ code: 'custom', path: ['packagePrice'], message: 'twoDecimals' });
      } else if (values.packagePrice < 0) {
        ctx.addIssue({ code: 'custom', path: ['packagePrice'], message: 'packagePriceNonNegative' });
      }
      if (!values.packageItems.length) {
        ctx.addIssue({ code: 'custom', path: ['packageItems'], message: 'packageItemRequired' });
      }
      const combinations = new Set<string>();
      values.packageItems.forEach((item, index) => {
        const productId = item.productId.trim();
        const variantId = item.variantId?.trim() || null;

        if (!productId) {
          ctx.addIssue({
            code: 'custom',
            path: ['packageItems', index, 'productId'],
            message: 'productRequired',
          });
        }

        if (
          item.quantity === null ||
          !Number.isFinite(item.quantity) ||
          !Number.isInteger(item.quantity) ||
          item.quantity < 1
        ) {
          ctx.addIssue({
            code: 'custom',
            path: ['packageItems', index, 'quantity'],
            message: 'quantityMinimum',
          });
        }

        if (productId) {
          const combination = `${productId}::${variantId ?? 'null'}`;
          if (combinations.has(combination)) {
            ctx.addIssue({
              code: 'custom',
              path: ['packageItems', index, 'variantId'],
              message: 'duplicatePackageItem',
            });
          }
          combinations.add(combination);
        }
      });
    }
  });

export type OfferFormValues = z.infer<typeof offerSchema>;

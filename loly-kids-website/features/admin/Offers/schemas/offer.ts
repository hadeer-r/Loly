import { z } from 'zod';
import { DiscountType, OfferType } from '../offers.types';

const dateInput = z.string().min(1, 'startRequired').refine((value) => !Number.isNaN(Date.parse(value)), 'invalidDate');
const amount = z.number().finite('numberRequired').refine((value) => Math.abs(value * 100 - Math.round(value * 100)) < 1e-7, 'twoDecimals');

export const offerSchema = z.object({
  type: z.nativeEnum(OfferType),
  name: z.string().trim().min(1, 'nameRequired').max(300, 'nameTooLong'),
  description: z.string().nullable().refine((value) => value === null || value.length <= 5000, 'descriptionTooLong'),
  startAt: dateInput,
  endAt: dateInput,
  isFeatured: z.boolean(),
  isActive: z.boolean(),
  discountType: z.nativeEnum(DiscountType).nullable(),
  discountValue: amount.nullable(),
  payQuantity: z.number().nullable(),
  freeQuantity: z.number().nullable(),
  packagePrice: amount.nullable(),
  productIds: z.array(z.string().min(1)),
  packageItems: z.array(z.object({
    productId: z.string().min(1, 'productRequired'),
    variantId: z.string().uuid().nullable(),
    quantity: z.number().int().min(1, 'quantityMinimum'),
  })),
}).superRefine((values, ctx) => {
  if (Date.parse(values.endAt) <= Date.parse(values.startAt)) {
    ctx.addIssue({ code: 'custom', path: ['endAt'], message: 'endMustBeAfterStart' });
  }

  if (values.type === OfferType.ProductDiscount) {
    if (values.discountType === null) ctx.addIssue({ code: 'custom', path: ['discountType'], message: 'discountTypeRequired' });
    if (values.discountValue === null || values.discountValue <= 0) {
      ctx.addIssue({ code: 'custom', path: ['discountValue'], message: 'discountValuePositive' });
    } else if (values.discountType === DiscountType.Percentage && values.discountValue > 100) {
      ctx.addIssue({ code: 'custom', path: ['discountValue'], message: 'percentageMaximum' });
    }
    if (!values.productIds.length) ctx.addIssue({ code: 'custom', path: ['productIds'], message: 'productRequired' });
  }

  if (values.type === OfferType.BuyGet) {
    if (values.payQuantity === null || !Number.isInteger(values.payQuantity) || values.payQuantity < 2) {
      ctx.addIssue({ code: 'custom', path: ['payQuantity'], message: 'payQuantityMinimum' });
    }
    if (values.freeQuantity === null || !Number.isInteger(values.freeQuantity) || values.freeQuantity < 1) {
      ctx.addIssue({ code: 'custom', path: ['freeQuantity'], message: 'freeQuantityMinimum' });
    } else if (values.payQuantity !== null && values.freeQuantity >= values.payQuantity) {
      ctx.addIssue({ code: 'custom', path: ['freeQuantity'], message: 'freeQuantityBelowPay' });
    }
    if (!values.productIds.length) ctx.addIssue({ code: 'custom', path: ['productIds'], message: 'productRequired' });
  }

  if (values.type === OfferType.PackagePrice) {
    if (values.packagePrice === null || values.packagePrice < 0) {
      ctx.addIssue({ code: 'custom', path: ['packagePrice'], message: 'packagePriceNonNegative' });
    }
    if (!values.packageItems.length) ctx.addIssue({ code: 'custom', path: ['packageItems'], message: 'packageItemRequired' });
    const combinations = new Set<string>();
    values.packageItems.forEach((item, index) => {
      const combination = `${item.productId}::${item.variantId ?? 'null'}`;
      if (combinations.has(combination)) {
        ctx.addIssue({ code: 'custom', path: ['packageItems', index, 'variantId'], message: 'duplicatePackageItem' });
      }
      combinations.add(combination);
    });
  }
});

export type OfferFormValues = z.infer<typeof offerSchema>;

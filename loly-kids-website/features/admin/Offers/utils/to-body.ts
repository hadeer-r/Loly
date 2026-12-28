import { DiscountType, OfferType, type CreateAdminOfferRequest } from '../offers.types';
import type { OfferFormValues } from '../schemas/offer';

const toUtcIso = (value: string) => new Date(value).toISOString();

export function toOfferBody(values: OfferFormValues): CreateAdminOfferRequest {
  const common = {
    name: values.name.trim(),
    description: values.description?.trim() || null,
    startAt: toUtcIso(values.startAt),
    endAt: toUtcIso(values.endAt),
    isFeatured: values.isFeatured,
    isActive: values.isActive,
  };

  if (values.type === OfferType.ProductDiscount) {
    return {
      ...common,
      type: OfferType.ProductDiscount,
      discountType: values.discountType ?? DiscountType.Percentage,
      discountValue: values.discountValue ?? 0,
      productIds: [...values.productIds],
    };
  }

  if (values.type === OfferType.BuyGet) {
    return {
      ...common,
      type: OfferType.BuyGet,
      payQuantity: values.payQuantity ?? 0,
      freeQuantity: values.freeQuantity ?? 0,
      productIds: [...values.productIds],
    };
  }

  return {
    ...common,
    type: OfferType.PackagePrice,
    packagePrice: values.packagePrice ?? 0,
    packageItems: values.packageItems.map((item) => ({ ...item })),
  };
}

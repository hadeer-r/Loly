import { OfferType, type CreateAdminOfferRequest } from '../offers.types';
import type { OfferFormValues } from '../schemas/offer';

const toUtcIso = (value: string) => new Date(value).toISOString();

const normalizeIds = (ids: string[]) =>
  Array.from(new Set(ids.map((id) => id.trim()).filter((id) => id.length > 0)));

export function toOfferBody(values: OfferFormValues): CreateAdminOfferRequest {
  const common = {
    name: values.name.trim(),
    description: values.description?.trim() || null,
    startAt: toUtcIso(values.startAt),
    endAt: toUtcIso(values.endAt),
    isFeatured: Boolean(values.isFeatured),
    isActive: Boolean(values.isActive),
  };

  switch (values.type) {
    case OfferType.ProductDiscount: {
      if (values.discountType === null || values.discountValue === null) {
        throw new Error('Product Discount offer requires discountType and discountValue.');
      }
      return {
        ...common,
        type: OfferType.ProductDiscount,
        discountType: values.discountType,
        discountValue: values.discountValue,
        productIds: normalizeIds(values.productIds),
      };
    }

    case OfferType.BuyGet: {
      if (values.payQuantity === null || values.freeQuantity === null) {
        throw new Error('Buy Get offer requires payQuantity and freeQuantity.');
      }
      return {
        ...common,
        type: OfferType.BuyGet,
        payQuantity: values.payQuantity,
        freeQuantity: values.freeQuantity,
        productIds: normalizeIds(values.productIds),
      };
    }

    case OfferType.PackagePrice: {
      if (values.packagePrice === null) {
        throw new Error('Package Price offer requires packagePrice.');
      }
      return {
        ...common,
        type: OfferType.PackagePrice,
        packagePrice: values.packagePrice,
        packageItems: values.packageItems.map((item) => ({
          productId: item.productId.trim(),
          variantId: item.variantId?.trim() || null,
          quantity: item.quantity ?? 1,
        })),
      };
    }

    default: {
      const exhaustive: never = values.type;
      throw new Error(`Unsupported offer type: ${String(exhaustive)}`);
    }
  }
}

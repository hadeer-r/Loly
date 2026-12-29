import {
  DiscountType,
  OfferType,
  type DiscountTypeResponse,
  type OfferTypeResponse,
} from '../offers.types';

export const OFFER_TYPE_TRANSLATION_KEY: Record<
  OfferTypeResponse,
  'types.ProductDiscount' | 'types.BuyGet' | 'types.PackagePrice'
> = {
  ProductDiscount: 'types.ProductDiscount',
  BuyGet: 'types.BuyGet',
  PackagePrice: 'types.PackagePrice',
};

export const OFFER_TYPE_RESPONSE_TO_REQUEST: Record<OfferTypeResponse, OfferType> = {
  ProductDiscount: OfferType.ProductDiscount,
  BuyGet: OfferType.BuyGet,
  PackagePrice: OfferType.PackagePrice,
};

export function isPercentageDiscount(
  discountType?: DiscountTypeResponse | DiscountType | null,
): boolean {
  return discountType === 'Percentage' || discountType === DiscountType.Percentage;
}

export function toDiscountTypeEnum(
  discountType?: DiscountTypeResponse | DiscountType | null,
): DiscountType {
  if (discountType === 'FixedAmount' || discountType === DiscountType.FixedAmount) {
    return DiscountType.FixedAmount;
  }
  return DiscountType.Percentage;
}

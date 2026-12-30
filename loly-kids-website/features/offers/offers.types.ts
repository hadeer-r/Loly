export type OfferTypeString = 'ProductDiscount' | 'BuyGet' | 'PackagePrice';
export type DiscountTypeString = 'Percentage' | 'FixedAmount';

export const OFFER_TYPE_CODE = {
  ProductDiscount: 0,
  BuyGet: 1,
  PackagePrice: 2,
} as const;

export type OfferTypeCode = (typeof OFFER_TYPE_CODE)[keyof typeof OFFER_TYPE_CODE];

export const DISCOUNT_TYPE_CODE = {
  Percentage: 0,
  FixedAmount: 1,
} as const;

export type DiscountTypeCode = (typeof DISCOUNT_TYPE_CODE)[keyof typeof DISCOUNT_TYPE_CODE];

export interface PackageItemVariant {
  id: string;
  sku: string;
  size: string | null;
  color: string | null;
  effectivePrice: number;
  imageCardUrl: string | null;
  isInStock: boolean;
}

export interface PublicPackageItem {
  productId: string;
  productName: string;
  primaryImageCardUrl: string | null;
  variantId: string | null;
  variantSku: string | null;
  variantSize: string | null;
  variantColor: string | null;
  variantImageCardUrl: string | null;
  isInStock: boolean;
  quantity: number;
  variants?: PackageItemVariant[];
}

export interface PublicOffer {
  id: string;
  type: OfferTypeString;
  name: string;
  description: string | null;
  startAt: string;
  endAt: string;
  isFeatured: boolean;
  discountType: DiscountTypeString | null;
  discountValue: number | null;
  payQuantity: number | null;
  freeQuantity: number | null;
  packagePrice: number | null;
  productIds: string[];
  packageItems: PublicPackageItem[];
}

export interface PublicOffersResponse {
  items: PublicOffer[];
  page?: number;
  pageSize?: number;
  totalCount?: number;
}

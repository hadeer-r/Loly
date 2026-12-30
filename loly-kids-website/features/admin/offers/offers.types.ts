import type {
  DiscountTypeCode,
  DiscountTypeString,
  OfferTypeCode,
  OfferTypeString,
  PublicPackageItem,
} from '../../offers/offers.types';

export interface PackageOfferItemRequest {
  productId: string;
  variantId: string | null;
  quantity: number;
}

export interface AdminOffer {
  id: string;
  type: OfferTypeString;
  name: string;
  description: string | null;
  startAt: string;
  endAt: string;
  isFeatured: boolean;
  isActive: boolean;
  discountType: DiscountTypeString | null;
  discountValue: number | null;
  payQuantity: number | null;
  freeQuantity: number | null;
  packagePrice: number | null;
  productIds: string[];
  packageItems: PublicPackageItem[];
}

export interface AdminOffersResponse {
  items: AdminOffer[];
  page?: number;
  pageSize?: number;
  totalCount?: number;
}

export interface OfferMutationBody {
  type: OfferTypeCode;
  name: string;
  description: string | null;
  startAt: string;
  endAt: string;
  isFeatured: boolean;
  isActive: boolean;
  discountType: DiscountTypeCode | null;
  discountValue: number | null;
  payQuantity: number | null;
  freeQuantity: number | null;
  packagePrice: number | null;
  productIds: string[] | null;
  packageItems: PackageOfferItemRequest[] | null;
}

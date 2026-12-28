export enum OfferType {
  ProductDiscount = 0,
  BuyGet = 1,
  PackagePrice = 2,
}

export enum DiscountType {
  Percentage = 0,
  FixedAmount = 1,
}

export interface OfferPackageItem {
  productId: string;
  variantId: string | null;
  quantity: number;
}

export interface OfferCommonFields {
  id: string;
  type: OfferType;
  name: string;
  description: string | null;
  startAt: string;
  endAt: string;
  isFeatured: boolean;
  isActive: boolean;
  discountType?: DiscountType | null;
  discountValue?: number | null;
  payQuantity?: number | null;
  freeQuantity?: number | null;
  packagePrice?: number | null;
  productIds?: string[] | null;
  packageItems?: OfferPackageItem[] | null;
  createdAt?: string;
  updatedAt?: string;
}

export type AdminOffer = OfferCommonFields;
export type AdminOfferDetails = OfferCommonFields;

export interface AdminOffersResponse {
  items: AdminOffer[];
  page: number;
  pageSize: number;
  totalCount: number;
}

export interface OfferWriteCommon {
  name: string;
  description: string | null;
  startAt: string;
  endAt: string;
  isFeatured: boolean;
  isActive: boolean;
}

export type CreateAdminOfferRequest =
  | (OfferWriteCommon & {
      type: OfferType.ProductDiscount;
      discountType: DiscountType;
      discountValue: number;
      productIds: string[];
      payQuantity?: null;
      freeQuantity?: null;
      packagePrice?: null;
      packageItems?: [];
    })
  | (OfferWriteCommon & {
      type: OfferType.BuyGet;
      payQuantity: number;
      freeQuantity: number;
      productIds: string[];
      discountType?: null;
      discountValue?: null;
      packagePrice?: null;
      packageItems?: [];
    })
  | (OfferWriteCommon & {
      type: OfferType.PackagePrice;
      packagePrice: number;
      packageItems: OfferPackageItem[];
      discountType?: null;
      discountValue?: null;
      payQuantity?: null;
      freeQuantity?: null;
      productIds?: [];
    });

export type UpdateAdminOfferRequest = CreateAdminOfferRequest;

export interface OffersQuery {
  page: number;
  pageSize: number;
}

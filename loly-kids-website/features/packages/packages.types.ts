export const PACKAGE_PRICE_OFFER_TYPE = 2 as const;
export const DEFAULT_PACKAGES_PAGE_SIZE = 20 as const;

export interface PackageItem {
  productId: string;
  productName: string;
  primaryImageCardUrl: string;
  variantId: string | null;
  quantity: number;
  variantSize:string;
  variantColor:string;
}

export interface Package {
  id: string;
  type: 'PackagePrice';
  name: string;
  description: string;
  startAt: string;
  endAt: string;
  isFeatured: boolean;
  discountType: null;
  discountValue: null;
  payQuantity: null;
  freeQuantity: null;
  packagePrice: number;
  productIds: string[];
  packageItems: PackageItem[];
}

export interface PackagesResponse {
  items: Package[];
  page: number;
  pageSize: number;
  totalCount: number;
}

export interface PackagesQuery {
  page: number;
  pageSize?: number;
}

export interface PackagesViewProps {
  packages: PackagesResponse;
  hasError?: boolean;
}

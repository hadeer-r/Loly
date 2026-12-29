export const BUY_GET_OFFER_TYPE = 1 as const;
export const DEFAULT_BUY_GET_PAGE_SIZE = 20 as const;

export interface BuyGetProduct {
  productId: string;
  name: string;
  price: number;
  imageUrl: string;
}

export interface BuyGetOffer {
  id: string;
  type: 'BuyGet';
  name: string;
  description: string;
  startAt: string;
  endAt: string;
  isFeatured: boolean;
  discountType: null;
  discountValue: null;
  payQuantity: number;
  freeQuantity: number;
  packagePrice: null;
  productIds: string[];
  packageItems: BuyGetProduct[];
}

export interface BuyGetOffersResponse {
  items: BuyGetOffer[];
  page: number;
  pageSize: number;
  totalCount: number;
}

export interface BuyGetOffersQuery {
  page: number;
  pageSize?: number;
}

export interface BuyGetOffersViewProps {
  offers: BuyGetOffersResponse;
  hasError?: boolean;
}

import { PublicAgeRange } from "../ageRangesCustomer/getAgeRanges.types";
import { Category } from "../categories/categories.types";
import { ProductFilters } from "./utils/filters";
import type { ActiveOffer, MultilingualProductFields } from '../productDetails/product.types';

export type { ActiveOffer, ActiveOfferType, ActiveOfferDiscountType } from '../productDetails/product.types';

// features/products/products.types.ts
export interface Product extends Partial<MultilingualProductFields> {
  id: string;
  primaryCategoryId: string;
  name: string;
  basePrice: number;
  minEffectivePrice: number;
  maxEffectivePrice: number;
  minDiscountedPrice: number | null;
  maxDiscountedPrice: number | null;
  activeOffer: ActiveOffer | null;
  isDepositRequired: boolean;
  depositPrice: number | null;
  isInStock: boolean;
  primaryImageCardUrl: string | null;
  createdAt: string;
}

export interface ProductsResponse {
  items: Product[];
  page: number;
  pageSize: number;
  totalCount: number;
}


export type productsView={
  products:ProductsResponse,
  categories:Category[]
  ageRanges:PublicAgeRange[],
  filters:ProductFilters,
  highestPrice:number
}

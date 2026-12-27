/**
 * Central Offer API assumptions. No Offers DTO or OpenAPI contract is present
 * in this repository; keep response and write fields here for easy alignment.
 */
export interface AdminOffer {
  id: string;
  title: string;
  discountPercent: number;
  endDate: string;
  isActive: boolean;
  productIds: string[];
}

export interface AdminOfferDetails extends AdminOffer {
  createdAt: string;
  updatedAt: string;
}

export interface AdminOffersResponse {
  items: AdminOffer[];
  page: number;
  pageSize: number;
  totalCount: number;
}

export interface OfferWriteRequest {
  title: string;
  discountPercent: number;
  endDate: string;
  isActive: boolean;
  productIds: string[];
}

export interface OffersQuery {
  page: number;
  pageSize: number;
}

export type CreateAdminOfferRequest = OfferWriteRequest;
export type UpdateAdminOfferRequest = OfferWriteRequest;

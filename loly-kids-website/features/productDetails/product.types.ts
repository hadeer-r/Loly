export interface ProductImage {
  id: string;
  detailUrl: string;
  cardThumbnailUrl: string;
  width: number;
  height: number;
  sortOrder: number;
  variantId: string | null;
}

export interface ProductVideo {
  id: string;
  url: string;
  contentType: string;
  sizeBytes: number;
  durationSeconds: number;
  sortOrder: number;
}

export interface ProductVariant {
  id: string;
  sku: string;
  size: string | null;
  color: string | null;
  stockQuantity: number;
  isInStock: boolean;
  effectivePrice: number;
  discountedEffectivePrice:number | null
}

export type ProductLanguage = 'ar' | 'en';

export interface MultilingualProductFields {
  sourceLanguage: ProductLanguage;
  nameEn: string | null;
  nameAr: string | null;
  descriptionEn: string | null;
  descriptionAr: string | null;
}

export type ActiveOfferType = 'ProductDiscount' | 'BuyGet' | 'PackagePrice';
export type ActiveOfferDiscountType = 'Percentage' | 'FixedAmount';

export interface ActiveOffer {
  offerId: string;
  type: ActiveOfferType;
  name: string;
  discountType: ActiveOfferDiscountType | null;
  discountValue: number | null;
  payQuantity: number | null;
  freeQuantity: number | null;
  endsAt: string;
}

export interface ProductDetails extends MultilingualProductFields {
  id: string;
  primaryCategoryId: string;
  name: string;
  description: string | null;
  basePrice: number;
  minDiscountedPrice: number | null;
  maxDiscountedPrice: number | null;
  activeOffer: ActiveOffer | null;
  isDepositRequired: boolean;
  depositPrice: number | null;
  weightInGrams: number;
  requiresCustomDelivery: boolean;
  isInStock: boolean;
  categories: { id: string; name: string; slug: string }[];
  ageRanges: { id: string; name: string }[]; // check the shape, it was empty
  images: ProductImage[];
  videos: ProductVideo[];
  variants: ProductVariant[];
  createdAt: string;
}

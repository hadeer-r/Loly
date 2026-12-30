// cart.types.ts
export const CART_ITEM_TYPE = {
  Product: 1,
  Package: 2,
} as const;

export type CartItemTypeCode =
  (typeof CART_ITEM_TYPE)[keyof typeof CART_ITEM_TYPE];

export interface CartPackageComponent {
  productId: string;
  productName: string;
  variantId: string;
  sku?: string | null;
  size: string | null;
  color: string | null;
  imageCardUrl: string | null;
  quantityPerPackage: number;
}

export interface CartItemIssue {
  code?: string;
  message?: string;
  detail?: string;
}

export interface CartItem {
  id: string;
  itemType: string | number;
  productId: string | null;
  variantId: string | null;
  packageOfferId: string | null;
  name: string;
  size: string | null;
  color: string | null;
  imageCardUrl: string | null;
  quantity: number;
  originalTotal: number;
  payableTotal: number;
  availableStock: number;
  issues: (string | CartItemIssue)[];
  packageComponents?: CartPackageComponent[] | null;
}

export interface Cart {
  cartId: string | null; // null when the cart is empty
  items: CartItem[];
  totalItemsCount: number;
  subtotal: number;
  discountTotal: number;
  payableTotal: number;
  depositTotal: number;
  totalWeightInGrams: number;
  requiresCustomDelivery: boolean;
  hasBlockingIssues: boolean;
}

export interface PackageItemSelectionRequest {
  productId: string;
  variantId: string;
}

export interface AddCartItemBody {
  itemType: CartItemTypeCode;
  productId: string | null;
  variantId: string | null;
  packageOfferId: string | null;
  quantity: number;
  packageItemSelections?: PackageItemSelectionRequest[] | null;
}

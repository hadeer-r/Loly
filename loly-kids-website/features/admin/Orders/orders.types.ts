export interface AdminOrder {
  id: string;
  orderNumber: string;
  customerId: string | null;
  isGuestOrder: boolean;
  customerName: string;
  customerEmail: string | null;
  customerPhone: string;
  orderStatus: string;
  paymentStatus: string;
  deliveryTier: string;
  paymentMethodName: string;
  payableTotal: number;
  shippingFee?: number | null;
  depositTotal: number;
  itemsCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface AdminOrdersResponse {
  items: AdminOrder[];
  page: number;
  pageSize: number;
  totalCount: number;
}

export interface ShippingAddress {
  governorate?: string | null;
  district?: string | null;
  street?: string | null;
  whatsAppPhone?: string | null;
}

export interface AdminOrderItem {
  id: string;
  itemType: string;
  productId: string | null;
  variantId: string | null;
  packageOfferId: string | null;
  name: string;
  sku: string | null;
  size: string | null;
  color: string | null;
  quantity: number;
  paidUnits: number;
  freeUnits: number;
  fulfilledUnits: number;
  originalUnitPrice: number;
  effectiveUnitPrice: number;
  originalTotal: number;
  discountTotal: number;
  payableTotal: number;
  depositTotal: number;
  weightInGrams: number;
  appliedOfferId: string | null;
  appliedOfferType: string | null;
  appliedOfferName: string | null;
  components: Record<string, unknown>[];
}

export interface AdminOrderDetails extends Omit<AdminOrder, 'itemsCount'> {
  paymentMethodId: string | null;
  paymentMethodRequiresManualConfirmation: boolean;
  deliveryNoticeAcknowledged: boolean;
  deliveryNoticeAcknowledgedAt: string | null;
  shippingAddress: ShippingAddress | null;
  subtotal: number;
  discountTotal: number;
  totalWeightInGrams: number;
  paymentConfirmedByUserId: string | null;
  paymentConfirmedAt: string | null;
  paymentReference: string | null;
  paymentNotes: string | null;
  items: AdminOrderItem[];
  statusHistory: Record<string, unknown>[];
  paymentHistory: Record<string, unknown>[];
}

export interface OrdersQuery {
  page: number;
  pageSize: number;
}

export interface UpdateOrderStatusRequest {
  status: number;
  notes: string | null;
}

export interface UpdateOrderPaymentRequest {
  paymentStatus: number;
  reference: string | null;
  notes: string | null;
}

export interface ExportOrdersRequest {
  orderIds: string[];
  orderStatus: number | null;
  paymentStatus: number | null;
  deliveryTier: number | null;
  search: string | null;
  fromUtc: string | null;
  toUtc: string | null;
}

export const orderStatusValues = {
  PendingPayment: 1,
  Confirmed: 2,
  Processing: 3,
  Shipped: 4,
  Delivered: 5,
} as const;

export const paidPaymentStatus = 3;

export type UserRole = 'Customer' | 'Admin' | 'Support';

export interface CurrentUser {
  id: string;
  role: UserRole;
  fullName?: string;
  email?: string;
  phone?: string;
  emailVerified?: boolean;
  birthDate:string;
  gender:string
}
export interface AdminResponse{
  user:CurrentUser
}

export interface Address {
  id: string;
  governorate: string;
  district: string;
  street: string;
  whatsAppPhone: string;
  isDefault: boolean;
}

export interface AddressBody extends Omit<Address, 'id'> {
  userId: string;
  countryCode: string | null;
}
export interface OrderSummary {
  id: string;
  orderNumber: string;
  orderStatus: string;
  paymentStatus: string;
  deliveryTier: string;
  paymentMethodName: string;
  payableTotal: number;
  depositTotal: number;
  remainingBalance: number;
  itemsCount: number;
  createdAt: string;
}

export interface OrdersResponse {
  items: OrderSummary[];
  page: number;
  pageSize: number;
  totalCount: number;
}

export interface OrderDetails extends Omit<OrderSummary, 'itemsCount'> {
  customerName: string;
  customerPhone: string;
  subtotal: number;
  discountTotal: number;
  shippingAddress: { governorate: string; district: string; street: string; whatsAppPhone: string | null };
  items: {
    id: string;
    name: string;
    size: string | null;
    color: string | null;
    quantity: number;
    payableTotal: number;
  }[];
}
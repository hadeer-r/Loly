const orderStatusTranslationKeys: Record<string, string> = {
  PendingPayment: 'statuses.order.pendingPayment',
  Confirmed: 'statuses.order.confirmed',
  Processing: 'statuses.order.processing',
  Shipped: 'statuses.order.shipped',
  Delivered: 'statuses.order.delivered',
};

const paymentStatusTranslationKeys: Record<string, string> = {
  Paid: 'statuses.payment.paid',
  Unpaid: 'statuses.payment.unpaid',
  AwaitingManualPayment: 'statuses.payment.awaitingManualPayment',
};

const deliveryTierTranslationKeys: Record<string, string> = {
  Standard: 'statuses.delivery.standard',
};

export function getOrderStatusTranslationKey(status: string) {
  return orderStatusTranslationKeys[status] ?? 'statuses.unknown';
}

export function getPaymentStatusTranslationKey(status: string) {
  return paymentStatusTranslationKeys[status] ?? 'statuses.unknown';
}

export function getDeliveryTierTranslationKey(tier: string) {
  return deliveryTierTranslationKeys[tier] ?? 'statuses.unknown';
}

export function getOrderStatusBadgeClass(status: string) {
  if (status === 'Delivered') return 'bg-green-100 text-green-600';
  if (status === 'Shipped') return 'bg-blue-100 text-blue-600';
  return 'bg-yellow-100 text-yellow-600';
}

export function getPaymentStatusBadgeClass(status: string) {
  if (status === 'Paid') return 'bg-green-100 text-green-600';
  if (status === 'Unpaid' || status === 'AwaitingManualPayment') {
    return 'bg-yellow-100 text-yellow-600';
  }
  return 'bg-gray-100 text-gray-600';
}


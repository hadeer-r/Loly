// components/StatusBadge.tsx
'use client';
import { useTranslations } from 'next-intl';

const colors: Record<string, string> = {
  PendingPayment: 'bg-orange-100 text-orange-600',
  AwaitingManualPayment: 'bg-orange-100 text-orange-600',
  Unpaid: 'bg-gray-100 text-gray-600',
  Confirmed: 'bg-loly-sky/10 text-loly-sky',
  Delivered: 'bg-green-100 text-green-600',
  Paid: 'bg-green-100 text-green-600',
};

// "PendingPayment" -> "Pending Payment"
export const readable = (value: string) => value.replace(/([a-z])([A-Z])/g, '$1 $2');

const translationKeys: Record<'order' | 'payment', Record<string, string>> = {
  order: {
    PendingPayment: 'orders.statuses.order.pendingPayment',
    Confirmed: 'orders.statuses.order.confirmed',
    Processing: 'orders.statuses.order.processing',
    Shipped: 'orders.statuses.order.shipped',
    Delivered: 'orders.statuses.order.delivered',
  },
  payment: {
    AwaitingManualPayment: 'orders.statuses.payment.awaitingManualPayment',
    Unpaid: 'orders.statuses.payment.unpaid',
    Paid: 'orders.statuses.payment.paid',
  },
};

export default function StatusBadge({ status, type }: { status: string; type: 'order' | 'payment' }) {
  const t = useTranslations('Profile');
  const translationKey = translationKeys[type][status];

  return (
    <span className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase ${colors[status] ?? 'bg-gray-100 text-gray-600'}`}>
      {translationKey && t.has(translationKey) ? t(translationKey) : status}
    </span>
  );
}
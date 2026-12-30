// components/OrderCard.tsx
import { OrderSummary } from '../profile.types';
import StatusBadge from './StatusBadge';
import { useFormatter, useTranslations } from 'next-intl';

export default function OrderCard({ order, onOpen }: { order: OrderSummary; onOpen: () => void }) {
  const t = useTranslations('Profile');
  const formatter = useFormatter();
  const paymentMethods: Record<string, string> = {
    'Cash on Delivery': 'cashOnDelivery',
    InstaPay: 'instaPay',
  };
  const paymentMethodKey = paymentMethods[order.paymentMethodName];

  return (
    <button type="button" onClick={onOpen}
      className="w-full text-start border border-loly-pink/20 rounded-2xl p-4 bg-gray-50/50 hover:shadow-md transition-all">
      <div className="flex flex-wrap justify-between gap-2">
        <div>
          <p className="font-bold text-gray-800 text-sm">{order.orderNumber}</p>
          <p className="text-xs text-gray-400">
            {formatter.dateTime(new Date(order.createdAt), { day: 'numeric', month: 'short', year: 'numeric' })}
            {' · '}{t('orders.itemCount', { count: order.itemsCount })}
          </p>
        </div>
        <div className="text-end">
          <p className="font-bold text-loly-sky">{order.payableTotal} {t('orders.currency')}</p>
          {order.shippingFee !== null && order.shippingFee !== undefined && (
            <p className="text-[11px] text-gray-400">
              {t('orders.shippingFee')}: {order.shippingFee} {t('orders.currency')}
            </p>
          )}
        </div>
      </div>
      <div className="flex flex-wrap items-center gap-2 mt-3">
        <StatusBadge status={order.orderStatus} type="order" />
        <StatusBadge status={order.paymentStatus} type="payment" />
        <span className="text-xs text-gray-500">
          {paymentMethodKey && t.has(`orders.paymentMethods.${paymentMethodKey}`)
            ? t(`orders.paymentMethods.${paymentMethodKey}`)
            : order.paymentMethodName}
        </span>
      </div>
    </button>
  );
}
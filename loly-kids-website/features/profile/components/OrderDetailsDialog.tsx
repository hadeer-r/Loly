// components/OrderDetailsDialog.tsx
'use client';
import { Dialog, DialogContent, DialogTitle } from '@mui/material';
import { useTranslations } from 'next-intl';
import { useMyOrder } from '../hooks/useMyOrder';
import StatusBadge from './StatusBadge';
import { toError } from '../../../lib/errors';

const Row = ({ label, value, currency }: { label: string; value: number; currency: string }) => (
  <p className="flex justify-between text-sm"><span>{label}</span><span>{value} {currency}</span></p>
);

export default function OrderDetailsDialog({ id, onClose }: { id: string; onClose: () => void }) {
  const t = useTranslations('Profile');
  const { data: order, error } = useMyOrder(id);

  return (
    <Dialog open onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle className="flex justify-between">
        <span>{order?.orderNumber ?? t('orders.orderDetails')}</span>
        <button type="button" aria-label={t('orders.close')} onClick={onClose}>✕</button>
      </DialogTitle>
      <DialogContent dividers>
        {!order ? (
          <p>{error ? toError(error).message : t('loading')}</p>
        ) : (
          <div className="space-y-5">
            <div className="flex gap-2">
              <StatusBadge status={order.orderStatus} type="order" />
              <StatusBadge status={order.paymentStatus} type="payment" />
            </div>

            <ul className="space-y-2">
              {order.items.map((item) => (
                <li key={item.id} className="flex justify-between gap-3 bg-gray-50 rounded-2xl p-3 text-sm">
                  <div>
                    <p className="font-bold" dir="auto">{item.name}</p>
                    <p className="text-xs text-gray-400" dir="auto">
                      {[item.size, item.color, t('orders.quantity', { quantity: item.quantity })].filter(Boolean).join(' · ')}
                    </p>
                  </div>
                  <p className="font-bold whitespace-nowrap">{item.payableTotal} {t('orders.currency')}</p>
                </li>
              ))}
            </ul>

            <div className="space-y-1 border-t pt-3">
              <Row label={t('orders.subtotal')} value={order.subtotal} currency={t('orders.currency')} />
              {order.discountTotal > 0 && <Row label={t('orders.discount')} value={-order.discountTotal} currency={t('orders.currency')} />}
              {order.shippingFee !== null && order.shippingFee !== undefined && (
                <Row label={t('orders.shippingFee')} value={order.shippingFee} currency={t('orders.currency')} />
              )}
              <Row label={t('orders.total')} value={order.payableTotal} currency={t('orders.currency')} />
              {order.depositTotal > 0 && <Row label={t('orders.deposit')} value={order.depositTotal} currency={t('orders.currency')} />}
              {order.paymentStatus !== 'Paid' && <Row label={t('orders.remaining')} value={order.remainingBalance} currency={t('orders.currency')} />}
            </div>

            <div className="text-sm text-gray-600 border-t pt-3">
              <p className="font-bold text-gray-800">{t('orders.shippingAddress')}</p>
              <p dir="auto">
                {order.shippingAddress.governorate}, {order.shippingAddress.district}, {order.shippingAddress.street}
              </p>
              <p>{order.shippingAddress.whatsAppPhone}</p>
            </div>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
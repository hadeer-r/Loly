'use client';

import { useTranslations } from 'next-intl';
import { FaBoxOpen, FaWhatsapp } from 'react-icons/fa';
import { useAdminOrderDetails } from '../hooks/useAdminOrderDetails';
import { useUpdateAdminOrderPayment } from '../hooks/useUpdateAdminOrderPayment';
import { useUpdateAdminOrderStatus } from '../hooks/useUpdateAdminOrderStatus';
import type { AdminOrder } from '../orders.types';
import { orderStatusValues, paidPaymentStatus } from '../orders.types';
import {
  getOrderStatusBadgeClass,
  getOrderStatusTranslationKey,
  getPaymentStatusBadgeClass,
  getPaymentStatusTranslationKey,
} from '../utils/order-labels';

interface OrderDetailsProps {
  order: AdminOrder;
}

type OrderStatusName = keyof typeof orderStatusValues;

export function OrderDetails({ order }: OrderDetailsProps) {
  const t = useTranslations('AdminOrders');
  const details = useAdminOrderDetails(order.id, true);
  const updateStatus = useUpdateAdminOrderStatus();
  const updatePayment = useUpdateAdminOrderPayment();
  const orderDetails = details.data;
  const address = orderDetails?.shippingAddress;
  const addressText = address
    ? [address.street, address.district, address.governorate].filter(Boolean).join(', ')
    : '—';
  const statusNames = Object.keys(orderStatusValues) as OrderStatusName[];
  const currentStatusIndex = statusNames.indexOf(order.orderStatus as OrderStatusName);
  const nextStatus = currentStatusIndex >= 0
    ? statusNames[currentStatusIndex + 1]
    : undefined;
  const phoneNumber = (order.customerPhone || '').replace(/\D/g, '');
  const isPaid = order.paymentStatus === 'Paid';

  const updateToNextStatus = () => {
    if (!nextStatus) return;

    updateStatus.mutate({
      id: order.id,
      body: {
        status: orderStatusValues[nextStatus],
        notes: null,
      },
    });
  };

  const markPaymentAsPaid = () => {
    updatePayment.mutate({
      id: order.id,
      body: {
        paymentStatus: paidPaymentStatus,
        reference: null,
        notes: null,
      },
    });
  };

  return (
    <div className="grid grid-cols-1 gap-10 md:grid-cols-2">
      <section className="text-start">
        <h4 className="mb-4 flex items-center gap-2 font-serif font-bold text-gray-800">
          <FaBoxOpen className="text-loly-rose" />
          {t('details.productsOrdered')}
        </h4>

        {details.isLoading ? (
          <p className="text-sm text-gray-400">{t('details.loading')}</p>
        ) : details.isError ? (
          <div className="text-sm text-red-500">
            <p>{t('details.loadError')}</p>
            <button
              type="button"
              onClick={() => void details.refetch()}
              className="mt-1 font-bold hover:underline"
            >
              {t('tryAgain')}
            </button>
          </div>
        ) : (
          <div className="space-y-3">
            {(orderDetails?.items ?? []).map((item) => {
              const variant = [item.color, item.size].filter(Boolean).join(' / ')
                || item.sku
                || item.itemType;

              return (
                <div
                  key={item.id}
                  className="flex items-center justify-between rounded-2xl border border-gray-100 bg-gray-50 p-4"
                >
                  <div className="text-start">
                    <p className="text-sm font-bold text-gray-800">{item.name}</p>
                    <p className="text-[10px] font-bold uppercase tracking-widest text-loly-rose">
                      {variant}
                    </p>
                  </div>
                  <p className="text-sm font-bold text-gray-600" dir="ltr">
                    {item.quantity} x {item.effectiveUnitPrice} EGP
                  </p>
                </div>
              );
            })}
          </div>
        )}
      </section>

      <section className="space-y-6 text-start">
        {orderDetails && (
          <div className="space-y-2 rounded-2xl border border-gray-100 bg-gray-50 p-4 text-sm">
            <h4 className="mb-1 text-[10px] font-bold uppercase tracking-widest text-gray-400">
              {t('details.summary')}
            </h4>
            <p className="flex justify-between">
              <span className="text-gray-500">{t('details.subtotal')}</span>
              <span className="font-semibold text-gray-700" dir="ltr">{orderDetails.subtotal} EGP</span>
            </p>
            {orderDetails.discountTotal > 0 && (
              <p className="flex justify-between">
                <span className="text-gray-500">{t('details.discount')}</span>
                <span className="font-semibold text-gray-700" dir="ltr">-{orderDetails.discountTotal} EGP</span>
              </p>
            )}
            {orderDetails.shippingFee !== null && orderDetails.shippingFee !== undefined && (
              <p className="flex justify-between">
                <span className="text-gray-500">{t('details.shippingFee')}</span>
                <span className="font-semibold text-gray-700" dir="ltr">{orderDetails.shippingFee} EGP</span>
              </p>
            )}
            <p className="flex justify-between border-t border-gray-200 pt-2 font-bold text-gray-800">
              <span>{t('columns.total')}</span>
              <span className="text-loly-sky" dir="ltr">{orderDetails.payableTotal} EGP</span>
            </p>
          </div>
        )}

        <div>
          <h4 className="mb-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">
            {t('details.shippingAddress')}
          </h4>
          <p className="rounded-2xl border-s-4 border-loly-sky/20 bg-gray-50 p-4 text-sm italic leading-relaxed text-gray-500">
            {addressText}
          </p>
        </div>

        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-bold text-gray-700">
              {t('columns.orderStatus')}:
            </span>
            <span
              className={`rounded-full px-3 py-1 text-[10px] font-bold ${getOrderStatusBadgeClass(order.orderStatus)}`}
            >
              {t(getOrderStatusTranslationKey(order.orderStatus))}
            </span>
          </div>
          {nextStatus && (
            <button
              type="button"
              disabled={updateStatus.isPending}
              onClick={updateToNextStatus}
              className="w-full rounded-xl border border-gray-200 bg-white py-3 font-bold text-gray-500 transition-all hover:border-loly-rose hover:text-loly-rose disabled:opacity-50"
            >
              {updateStatus.isPending
                ? t('details.updatingStatus')
                : t('details.updateStatusTo', {
                    status: t(getOrderStatusTranslationKey(nextStatus)),
                  })}
            </button>
          )}
        </div>

        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-bold text-gray-700">
              {t('columns.paymentStatus')}:
            </span>
            <span
              className={`rounded-full px-3 py-1 text-[10px] font-bold ${getPaymentStatusBadgeClass(order.paymentStatus)}`}
            >
              {t(getPaymentStatusTranslationKey(order.paymentStatus))}
            </span>
          </div>
          {!isPaid && (
            <button
              type="button"
              disabled={updatePayment.isPending}
              onClick={markPaymentAsPaid}
              className="w-full rounded-xl border border-gray-200 bg-white py-3 font-bold text-gray-500 transition-all hover:border-loly-rose hover:text-loly-rose disabled:opacity-50"
            >
              {updatePayment.isPending
                ? t('details.updatingPayment')
                : t('details.markAsPaid')}
            </button>
          )}
        </div>

        <a
          href={`https://wa.me/${phoneNumber}`}
          target="_blank"
          rel="noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-loly-sky py-3 font-bold text-white shadow-md transition-all hover:bg-loly-sky/80"
        >
          <FaWhatsapp />
          {t('details.contactWhatsApp')}
        </a>
      </section>
    </div>
  );
}

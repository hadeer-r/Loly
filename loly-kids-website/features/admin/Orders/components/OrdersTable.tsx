'use client';

import React from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';
import type { AdminOrder } from '../orders.types';
import {
  getDeliveryTierTranslationKey,
  getOrderStatusBadgeClass,
  getOrderStatusTranslationKey,
  getPaymentStatusBadgeClass,
  getPaymentStatusTranslationKey,
} from '../utils/order-labels';
import { OrderDetails } from './OrderDetails';

interface OrdersTableProps {
  orders: AdminOrder[];
  expandedOrder: string | null;
  onToggle: (id: string) => void;
}

export function OrdersTable({ orders, expandedOrder, onToggle }: OrdersTableProps) {
  const locale = useLocale();
  const t = useTranslations('AdminOrders');

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[1200px] border-collapse text-start overflow-x-scroll">
        <thead className="bg-gray-900 text-xs uppercase tracking-widest text-white">
          <tr>
            <th className="px-6 py-6 font-serif font-bold">{t('columns.orderNumber')}</th>
            <th className="px-6 py-6 font-serif font-bold">{t('columns.customer')}</th>
            <th className="px-6 py-6 font-serif font-bold">{t('columns.governorate')}</th>
            <th className="px-6 py-6 font-serif font-bold">{t('columns.itemsCount')}</th>
            <th className="px-6 py-6 font-serif font-bold">{t('columns.total')}</th>
            <th className="px-6 py-6 font-serif font-bold">{t('columns.orderStatus')}</th>
            <th className="px-6 py-6 font-serif font-bold">{t('columns.paymentStatus')}</th>
            <th className="px-6 py-6 font-serif font-bold">{t('columns.paymentMethod')}</th>
            <th className="px-6 py-6 font-serif font-bold">{t('columns.deliveryType')}</th>
            <th className="px-6 py-6 font-serif font-bold">{t('columns.orderDate')}</th>
            <th className="px-6 py-6 text-center font-serif font-bold">{t('columns.actions')}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {orders.map((order) => {
            const isExpanded = expandedOrder === order.id;

            return (
              <React.Fragment key={order.id}>
                <tr
                  className={`cursor-pointer transition-colors hover:bg-loly-pink/5 ${isExpanded ? 'bg-loly-pink/5' : ''}`}
                  onClick={() => onToggle(order.id)}
                >
                  <td className="px-6 py-5 font-bold text-gray-800" dir="ltr">
                    {order.orderNumber}
                  </td>
                  <td className="px-6 py-5 text-start">
                    <p className="text-sm font-bold">{order.customerName || '—'}</p>
                    <p className="text-[10px] text-gray-400" dir="ltr">
                      {order.customerPhone || order.customerEmail || '—'}
                    </p>
                  </td>
                  <td className="px-6 py-5 text-sm text-gray-600">—</td>
                  <td className="px-6 py-5 text-sm text-gray-600" dir="ltr">
                    {order.itemsCount}
                  </td>
                  <td className="px-6 py-5 font-bold text-loly-sky" dir="ltr">
                    <p>{order.payableTotal} EGP</p>
                    {order.shippingFee !== null && order.shippingFee !== undefined && (
                      <p className="text-[10px] font-medium text-gray-400">
                        {t('details.shippingFee')}: {order.shippingFee} EGP
                      </p>
                    )}
                  </td>
                  <td className="px-6 py-5">
                    <span
                      className={`rounded-full px-3 py-1 text-[10px] font-bold ${getOrderStatusBadgeClass(order.orderStatus)}`}
                    >
                      {t(getOrderStatusTranslationKey(order.orderStatus))}
                    </span>
                  </td>
                  <td className="px-6 py-5">
                    <span
                      className={`rounded-full px-3 py-1 text-[10px] font-bold ${getPaymentStatusBadgeClass(order.paymentStatus)}`}
                    >
                      {t(getPaymentStatusTranslationKey(order.paymentStatus))}
                    </span>
                  </td>
                  <td className="px-6 py-5 text-sm text-gray-600">
                    {order.paymentMethodName || '—'}
                  </td>
                  <td className="px-6 py-5 text-sm text-gray-600">
                    {t(getDeliveryTierTranslationKey(order.deliveryTier))}
                  </td>
                  <td className="px-6 py-5 text-xs text-gray-400" dir="ltr">
                    {new Date(order.createdAt).toLocaleDateString(locale)}
                  </td>
                  <td className="px-6 py-5 text-center">
                    <div className="flex justify-center">
                      {isExpanded ? <FaChevronUp /> : <FaChevronDown />}
                    </div>
                  </td>
                </tr>
                {isExpanded && (
                  <tr className="bg-white">
                    <td colSpan={11} className="animate-in slide-in-from-top-2 px-10 py-8 duration-300">
                      <OrderDetails order={order} />
                    </td>
                  </tr>
                )}
              </React.Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

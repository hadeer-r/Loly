'use client';

import { useTranslations } from 'next-intl';
import { FaSearch } from 'react-icons/fa';

interface OrdersFiltersProps {
  searchTerm: string;
  onSearchChange: (value: string) => void;
  status: string;
  onStatusChange: (value: string) => void;
}

export function OrdersFilters({
  searchTerm,
  onSearchChange,
  status,
  onStatusChange,
}: OrdersFiltersProps) {
  const t = useTranslations('AdminOrders');

  return (
    <div className="mb-8 grid grid-cols-1 gap-4 rounded-[2rem] border border-gray-100 bg-white p-6 shadow-sm md:grid-cols-4">
      <div className="relative col-span-1 md:col-span-2">
        <FaSearch className="absolute start-4 top-1/2 -translate-y-1/2 text-gray-400" />
        <input
          type="text"
          value={searchTerm}
          placeholder={t('searchPlaceholder')}
          className="w-full rounded-xl border-none bg-gray-50 py-3 ps-12 pe-4 text-start outline-none transition-all focus:ring-2 focus:ring-loly-sky"
          onChange={(event) => onSearchChange(event.target.value)}
        />
      </div>
      <select
        value={status}
        onChange={(event) => onStatusChange(event.target.value)}
        className="cursor-pointer rounded-xl border-none bg-gray-50 px-4 py-3 text-start outline-none focus:ring-2 focus:ring-loly-sky"
      >
        <option value="">{t('allStatuses')}</option>
        <option value="PendingPayment">{t('pendingPayment')}</option>
        <option value="Confirmed">{t('confirmed')}</option>
        <option value="Processing">{t('processing')}</option>
        <option value="Shipped">{t('shipped')}</option>
        <option value="Delivered">{t('delivered')}</option>
      </select>
    </div>
  );
}

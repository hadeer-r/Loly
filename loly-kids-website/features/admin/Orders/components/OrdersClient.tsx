'use client';

import { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { useAdminOrders } from '../hooks/useAdminOrders';
import { OrdersTable } from './OrdersTable';
import { OrdersFilters } from './OrdersFilters';
import { OrdersExportButton } from './OrdersExportButton';
import Pagination from '../../../products/components/Pagination';
import { orderStatusValues } from '../orders.types';

const pageSize = 20;

export default function OrdersClient() {
  const locale = useLocale();
  const t = useTranslations('AdminOrders');
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const [status, setStatus] = useState('');
  const [expandedOrder, setExpandedOrder] = useState<string | null>(null);
  const query = useAdminOrders({ page, pageSize });
  const orders = query.data?.items;
  const filteredOrders = useMemo(() => {
    const search = searchTerm.trim().toLowerCase();
    return (orders ?? []).filter((order) => {
      const searchableText = [
        order.orderNumber,
        order.customerName,
        order.customerPhone,
      ].join(' ').toLowerCase();
      const matchesSearch = !search || searchableText.includes(search);
      return matchesSearch && (!status || order.orderStatus === status);
    });
  }, [orders, searchTerm, status]);
  const orderStatusFilter = status in orderStatusValues
    ? orderStatusValues[status as keyof typeof orderStatusValues]
    : null;

  return (
    <div className="min-h-screen bg-gray-50 pb-20" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <main className="mx-auto md:w-[90%] w-full px-4 py-10 text-start md:px-6">
        <header className="mb-8 flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div>
            <h1 className="font-serif text-3xl font-bold text-gray-800">{t('title')}</h1>
            <p className="text-gray-400 text-sm">{t('description')}</p>
          </div>
          <div className="flex w-full flex-col items-center gap-3 sm:flex-row lg:w-auto">
            <OrdersExportButton search={searchTerm} orderStatus={orderStatusFilter} />
          </div>
        </header>

        <OrdersFilters
          searchTerm={searchTerm}
          onSearchChange={(value) => {
            setSearchTerm(value);
            setPage(1);
          }}
          status={status}
          onStatusChange={(value) => {
            setStatus(value);
            setPage(1);
          }}
        />

        <section className="bg-white rounded-[2.5rem] shadow-xl overflow-hidden border border-gray-100">
          {query.isLoading ? (
            <div className="p-12 text-center text-sm text-gray-400">{t('loading')}</div>
          ) : query.isError ? (
            <div className="p-12 text-center">
              <p className="font-semibold text-red-500">{t('loadError')}</p>
              <button
                type="button"
                onClick={() => void query.refetch()}
                className="mt-2 text-sm font-bold text-loly-sky hover:underline"
              >
                {t('tryAgain')}
              </button>
            </div>
          ) : filteredOrders.length === 0 ? (
            <div className="p-12 text-center">
              <p className="font-semibold text-gray-700">
                {t(searchTerm || status ? 'noResults' : 'noOrders')}
              </p>
            </div>
          ) : (
            <OrdersTable
              orders={filteredOrders}
              expandedOrder={expandedOrder}
              onToggle={(id) => setExpandedOrder((current) => (current === id ? null : id))}
            />
          )}
        </section>
        <Pagination
          page={page}
          totalPages={Math.max(1, Math.ceil((query.data?.totalCount ?? 0) / pageSize))}
          onChange={setPage}
        />
      </main>
    </div>
  );
}

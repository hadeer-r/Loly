// components/OrdersTab.tsx
'use client';
import { useState } from 'react';
import Link from 'next/link';
import { FaBoxOpen } from 'react-icons/fa';
import { useTranslations } from 'next-intl';
import Pagination from '../../products/components/Pagination';
import { useMyOrders } from '../hooks/useMyOrders';
import OrderCard from './OrderCard';
import OrderDetailsDialog from './OrderDetailsDialog';
import { toError } from '../../../lib/errors';

export default function OrdersTab() {
  const t = useTranslations('Profile');
  const [page, setPage] = useState(1);
  const [openId, setOpenId] = useState<string | null>(null);
  const { data, error, refetch } = useMyOrders(page);
  return ( 
    <div className="animate-in fade-in slide-in-from-bottom-4 md:slide-in-from-left-4 rtl:md:slide-in-from-right-4 duration-500">
      <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-6 font-serif text-start">{t('orderHistory')}</h3>

      {!data ? (
        error ? (
          <p>{toError(error).message}{' '}<button type="button" onClick={() => refetch()} className="underline">{t('tryAgain')}</button></p>
        ) : <p>{t('loading')}</p>
      ) : data.items.length === 0 ? (
        <div className="border-2 border-dashed border-loly-pink/30 rounded-3xl p-8 md:p-12 flex flex-col items-center text-center">
          <div className="bg-loly-pink/10 p-5 rounded-full text-loly-rose mb-4"><FaBoxOpen size={35} /></div>
          <p className="text-gray-500 italic text-sm">{t('emptyOrders')}</p>
          <Link href="/products" className="mt-4 bg-loly-sky text-white px-8 py-2 rounded-full font-bold text-sm">{t('startShopping')}</Link>
        </div>
      ) : (
        <>
          <div className="space-y-4">
            {data.items.map((order) => <OrderCard key={order.id} order={order} onOpen={() => setOpenId(order.id)} />)}
          </div>
          <Pagination
            page={page}
            totalPages={Math.ceil(data.totalCount / data.pageSize)}
            onChange={setPage}
            getItemAriaLabel={(type, targetPage) => {
              if (type === 'page') return t('orders.pagination.page', { page: targetPage ?? page });
              if (type === 'first' || type === 'last' || type === 'next' || type === 'previous') {
                return t(`orders.pagination.${type}`);
              }
              return t('orders.pagination.ellipsis');
            }}
          />
        </>
      )}

      {openId && <OrderDetailsDialog id={openId} onClose={() => setOpenId(null)} />}
    </div>
  );
}
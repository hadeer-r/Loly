'use client';

import { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { FaPlus, FaSearch } from 'react-icons/fa';
import Pagination from '../../../products/components/Pagination';
import { useAdminOffers } from '../hooks/useAdminOffers';
import type { AdminOffer } from '../offers.types';
import { DeleteAdminOfferDialog } from './DeleteAdminOfferDialog';
import { OfferFormDialog } from './OfferFormDialog';
import { OffersContent } from './OffersContent';

const pageSize = 20;

export default function OffersClient() {
  const locale = useLocale();
  const t = useTranslations('AdminOffers');
  const [page, setPage] = useState(1);
  const [search, setSearch] = useState('');
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [editingOffer, setEditingOffer] = useState<AdminOffer | null>(null);
  const [deletingOffer, setDeletingOffer] = useState<AdminOffer | null>(null);
  const [expandedOfferId, setExpandedOfferId] = useState<string | null>(null);
  const query = useAdminOffers({ page, pageSize });

  const offers = useMemo(() => {
    const searchValue = search.trim().toLowerCase();
    return (query.data?.items ?? []).filter((offer) =>
      offer.name.toLowerCase().includes(searchValue),
    );
  }, [query.data?.items, search]);
  console.log("offers",offers)

  const closeForm = () => {
    setIsCreateOpen(false);
    setEditingOffer(null);
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20" dir={locale === 'ar' ? 'rtl' : 'ltr'}>
      <main className="mx-auto max-w-7xl px-4 py-10 text-start md:px-6">
        <header className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-serif text-3xl font-bold text-gray-800">
              {t('pageTitle')}
            </h1>
            <p className="text-sm text-gray-400">{t('description')}</p>
          </div>
          <button
            type="button"
            onClick={() => setIsCreateOpen(true)}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-loly-rose px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-gray-900 active:scale-95 sm:w-auto"
          >
            <FaPlus />
            {t('createOffer')}
          </button>
        </header>

        <div className="mb-8 rounded-[2rem] border border-gray-100 bg-white p-6 shadow-sm">
          <div className="relative max-w-xl">
            <FaSearch className="absolute start-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="search"
              value={search}
              onChange={(event) => {
                setSearch(event.target.value);
                setPage(1);
              }}
              placeholder={t('searchPlaceholder')}
              className="w-full rounded-xl border-none bg-gray-50 py-3 ps-12 pe-4 text-start outline-none focus:ring-2 focus:ring-loly-sky"
            />
          </div>
        </div>

        <section className="overflow-hidden rounded-[2.5rem] border border-gray-100 bg-white shadow-xl">
          <OffersContent
            offers={offers}
            isLoading={query.isLoading}
            isError={query.isError}
            search={search}
            onRetry={() => void query.refetch()}
            onEdit={setEditingOffer}
            onDelete={setDeletingOffer}
            expandedOfferId={expandedOfferId}
            onToggleDetails={(id) => {
              setExpandedOfferId((current) => (current === id ? null : id));
            }}
          />
        </section>

        <Pagination
          page={page}
          totalPages={Math.max(1, Math.ceil((query.data?.totalCount ?? 0) / pageSize))}
          onChange={setPage}
        />
      </main>

      {(isCreateOpen || editingOffer) && (
        <OfferFormDialog
          offerId={editingOffer?.id}
          onClose={closeForm}
        />
      )}
      {deletingOffer && (
        <DeleteAdminOfferDialog
          offer={deletingOffer}
          onClose={() => setDeletingOffer(null)}
        />
      )}
    </div>
  );
}

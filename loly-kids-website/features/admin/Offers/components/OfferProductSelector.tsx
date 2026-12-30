'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { X } from 'lucide-react';
import Pagination from '../../../products/components/Pagination';
import { useAdminProducts } from '../../products/hooks/useAdminProducts';
import type { AdminProduct } from '../../products/products.types';
import { useOfferProductVariants } from '../hooks/useOfferProductVariants';

interface OfferProductSelectorProps {
  selectedProductIds: string[];
  onChange: (productIds: string[]) => void;
}

export function OfferProductSelector({
  selectedProductIds,
  onChange,
}: OfferProductSelectorProps) {
  const locale = useLocale();
  const t = useTranslations('AdminOffers');
  const [page, setPage] = useState(1);
  const query = useAdminProducts(page);
  const products = query.data?.items ?? [];

  const uniqueSelectedIds = Array.from(new Set(selectedProductIds.filter(Boolean)));

  const localizedName = (product: Pick<AdminProduct, 'name' | 'nameAr' | 'nameEn'>) =>
    locale === 'ar' ? product.nameAr || product.name : product.nameEn || product.name;

  const toggleProduct = (productId: string) => {
    const isSelected = uniqueSelectedIds.includes(productId);
    onChange(
      isSelected
        ? uniqueSelectedIds.filter((id) => id !== productId)
        : [...uniqueSelectedIds, productId],
    );
  };

  const removeProduct = (productId: string) => {
    onChange(uniqueSelectedIds.filter((id) => id !== productId));
  };

  return (
    <fieldset className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <legend className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
          {t('products')}
        </legend>
        <p className="text-xs text-gray-500">
          {t('selectedProducts', { count: uniqueSelectedIds.length })}
        </p>
      </div>

      {uniqueSelectedIds.length > 0 && (
        <div className="flex flex-wrap gap-2 rounded-2xl border border-loly-sky/20 bg-loly-sky/5 p-3">
          {uniqueSelectedIds.map((productId) => {
            const loadedProduct = products.find((product) => product.id === productId);
            return (
              <SelectedProductChip
                key={productId}
                productId={productId}
                knownName={loadedProduct ? localizedName(loadedProduct) : undefined}
                locale={locale}
                onRemove={() => removeProduct(productId)}
              />
            );
          })}
        </div>
      )}

      <div className="max-h-64 space-y-2 overflow-y-auto rounded-2xl border border-gray-100 bg-gray-50 p-3">
        {query.isLoading ? (
          <p className="p-4 text-center text-sm text-gray-400">{t('loadingProducts')}</p>
        ) : query.isError ? (
          <div className="p-4 text-center text-sm text-red-500">
            <p>{t('productsError')}</p>
            <button
              type="button"
              onClick={() => void query.refetch()}
              className="mt-1 font-bold hover:underline"
            >
              {t('tryAgain')}
            </button>
          </div>
        ) : products.length === 0 ? (
          <p className="p-4 text-center text-sm text-gray-400">{t('noProducts')}</p>
        ) : (
          products.map((product) => {
            const isSelected = uniqueSelectedIds.includes(product.id);
            const name = localizedName(product);

            return (
              <label
                key={product.id}
                className={`flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2 text-start text-sm transition ${
                  isSelected
                    ? 'bg-loly-sky/10 font-semibold text-gray-900 ring-1 ring-loly-sky/40'
                    : 'bg-white text-gray-700 hover:bg-gray-100/70'
                }`}
              >
                <input
                  type="checkbox"
                  checked={isSelected}
                  onChange={() => toggleProduct(product.id)}
                  className="accent-loly-sky"
                />
                <span className="min-w-0 flex-1 truncate">{name}</span>
                {!product.isActive && (
                  <span className="shrink-0 rounded-full bg-gray-100 px-2 py-0.5 text-[10px] font-bold text-gray-500">
                    {t('inactive')}
                  </span>
                )}
                {isSelected && (
                  <span className="shrink-0 rounded-full bg-loly-sky/20 px-2 py-0.5 text-[10px] font-bold text-loly-sky">
                    {t('selectedBadge')}
                  </span>
                )}
                <span className="shrink-0 text-xs text-gray-400" dir="ltr">
                  {product.basePrice} {t('currency')}
                </span>
              </label>
            );
          })
        )}
      </div>

      <Pagination
        page={page}
        totalPages={Math.max(
          1,
          Math.ceil((query.data?.totalCount ?? 0) / (query.data?.pageSize ?? 20)),
        )}
        onChange={setPage}
      />
    </fieldset>
  );
}

function SelectedProductChip({
  productId,
  knownName,
  locale,
  onRemove,
}: {
  productId: string;
  knownName?: string;
  locale: string;
  onRemove: () => void;
}) {
  const t = useTranslations('AdminOffers');
  const detailQuery = useOfferProductVariants(knownName ? '' : productId);
  const detail = detailQuery.data;
  const label =
    knownName ??
    (detail
      ? locale === 'ar'
        ? detail.nameAr || detail.name
        : detail.nameEn || detail.name
      : detailQuery.isLoading
        ? t('loadingProducts')
        : productId);

  return (
    <span className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-white px-3 py-1 text-xs font-semibold text-gray-700 shadow-sm ring-1 ring-loly-sky/30">
      <span className="truncate">{label}</span>
      <button
        type="button"
        onClick={onRemove}
        aria-label={t('removeProduct', { name: label })}
        title={t('removeItem')}
        className="shrink-0 rounded-full p-0.5 text-gray-400 transition hover:bg-red-50 hover:text-red-500"
      >
        <X size={13} />
      </button>
    </span>
  );
}

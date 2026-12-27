'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import Pagination from '../../../products/components/Pagination';
import { useAdminProducts } from '../../products/hooks/useAdminProducts';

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

  const toggleProduct = (productId: string) => {
    const isSelected = selectedProductIds.includes(productId);
    onChange(
      isSelected
        ? selectedProductIds.filter((id) => id !== productId)
        : [...selectedProductIds, productId],
    );
  };

  return (
    <fieldset className="space-y-3">
      <legend className="mb-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">
        {t('products')}
      </legend>
      <p className="text-xs text-gray-500">
        {t('selectedProducts', { count: selectedProductIds.length })}
      </p>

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
            const name = locale === 'ar'
              ? product.nameAr || product.name
              : product.nameEn || product.name;

            return (
              <label
                key={product.id}
                className="flex cursor-pointer items-center gap-3 rounded-xl bg-white px-3 py-2 text-start text-sm text-gray-700"
              >
                <input
                  type="checkbox"
                  checked={selectedProductIds.includes(product.id)}
                  onChange={() => toggleProduct(product.id)}
                  className="accent-loly-sky"
                />
                <span className="min-w-0 flex-1 truncate">{name}</span>
                <span className="shrink-0 text-xs text-gray-400" dir="ltr">
                  {product.basePrice} EGP
                </span>
              </label>
            );
          })
        )}
      </div>

      <Pagination
        page={page}
        totalPages={Math.max(1, Math.ceil((query.data?.totalCount ?? 0) / (query.data?.pageSize ?? 20)))}
        onChange={setPage}
      />
    </fieldset>
  );
}

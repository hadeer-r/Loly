'use client';

import { useLocale, useTranslations } from 'next-intl';
import { useState } from 'react';
import type { FieldError, FieldErrors } from 'react-hook-form';
import Pagination from '../../../products/components/Pagination';
import { useAdminProducts } from '../../products/hooks/useAdminProducts';
import type { AdminProduct } from '../../products/products.types';
import type { OfferPackageItem } from '../offers.types';
import { useOfferProductVariants } from '../hooks/useOfferProductVariants';
import type { OfferFormValues } from '../schemas/offer';

type PackageItemError = FieldError & { productId?: FieldError; variantId?: FieldError; quantity?: FieldError };

export function OfferPackageItemsField({ value, onChange, errors }: {
  value: OfferPackageItem[];
  onChange: (items: OfferPackageItem[]) => void;
  errors?: FieldErrors<OfferFormValues>['packageItems'];
}) {
  const locale = useLocale();
  const t = useTranslations('AdminOffers');
  const [page, setPage] = useState(1);
  const query = useAdminProducts(page);
  const products = query.data?.items ?? [];
  const totalPages = Math.max(1, Math.ceil((query.data?.totalCount ?? 0) / (query.data?.pageSize ?? 20)));

  const patch = (index: number, next: Partial<OfferPackageItem>) => {
    onChange(value.map((item, itemIndex) => itemIndex === index ? { ...item, ...next } : item));
  };

  return (
    <fieldset className="space-y-3">
      <legend className="mb-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">{t('packageItems')}</legend>
      {value.map((item, index) => {
        const currentProduct = products.find((product) => product.id === item.productId);
        const name = currentProduct
          ? (locale === 'ar' ? currentProduct.nameAr || currentProduct.name : currentProduct.nameEn || currentProduct.name)
          : item.productId;
        const itemErrors = errors ? (errors as unknown as PackageItemError[])[index] : undefined;
        return <PackageItemRow key={`${index}-${item.productId}`} item={item} index={index} name={name} products={products} locale={locale} errors={itemErrors} onChange={patch} onRemove={() => onChange(value.filter((_, itemIndex) => itemIndex !== index))} />;
      })}
      <button type="button" onClick={() => onChange([...value, { productId: '', variantId: null, quantity: 1 }])} className="rounded-xl bg-gray-100 px-4 py-2 text-sm font-bold text-gray-600 hover:bg-gray-200">
        {t('addPackageItem')}
      </button>
      {query.isError ? <p className="text-xs text-red-500">{t('productsError')}</p> : null}
      {products.length > 0 && <Pagination page={page} totalPages={totalPages} onChange={setPage} />}
    </fieldset>
  );
}

function PackageItemRow({ item, index, name, products, locale, errors, onChange, onRemove }: {
  item: OfferPackageItem;
  index: number;
  name: string;
  products: AdminProduct[];
  locale: string;
  errors?: PackageItemError;
  onChange: (index: number, next: Partial<OfferPackageItem>) => void;
  onRemove: () => void;
}) {
  const t = useTranslations('AdminOffers');
  const variantsQuery = useOfferProductVariants(item.productId);
  const variants = variantsQuery.data?.variants ?? [];
  const detail = variantsQuery.data;
  const selectedName = detail
    ? (locale === 'ar' ? detail.nameAr || detail.name : detail.nameEn || detail.name)
    : name;
  const inputClass = 'min-w-0 rounded-xl border-0 bg-white p-3 text-sm outline-none ring-1 ring-gray-200 focus:ring-2 focus:ring-loly-sky';

  return (
    <div className="grid grid-cols-1 gap-2 rounded-2xl bg-gray-50 p-3 sm:grid-cols-[2fr_2fr_1fr_auto]">
      <label className="space-y-1"><select aria-label={t('packageProduct')} className={inputClass} value={item.productId} onChange={(event) => onChange(index, { productId: event.target.value, variantId: null })}>
        <option value="">{t('selectProduct')}</option>
        {item.productId && !products.some((product) => product.id === item.productId) && <option value={item.productId}>{selectedName}</option>}
        {products.map((product) => <option key={product.id} value={product.id}>{locale === 'ar' ? product.nameAr || product.name : product.nameEn || product.name}</option>)}
      </select>{errors?.productId?.message && <span className="block text-xs text-red-500">{t(`validation.${errors.productId.message}`)}</span>}</label>
      <label className="space-y-1"><select aria-label={t('variant')} className={inputClass} value={item.variantId ?? ''} disabled={!item.productId || variantsQuery.isLoading} onChange={(event) => onChange(index, { variantId: event.target.value || null })}>
        <option value="">{t('anyVariant')}</option>
        {variants.map((variant) => <option key={variant.id} value={variant.id}>{[variant.size, variant.color].filter(Boolean).join(' / ') || variant.sku}</option>)}
      </select>{errors?.variantId?.message && <span className="block text-xs text-red-500">{t(`validation.${errors.variantId.message}`)}</span>}</label>
      <label className="space-y-1"><input aria-label={t('quantity')} className={inputClass} type="number" min={1} step={1} value={item.quantity} onChange={(event) => onChange(index, { quantity: event.target.value === '' ? 0 : Number(event.target.value) })} />{errors?.quantity?.message && <span className="block text-xs text-red-500">{t(`validation.${errors.quantity.message}`)}</span>}</label>
      <button type="button" onClick={onRemove} className="rounded-xl px-3 py-2 text-sm font-bold text-red-500 hover:bg-red-50">{t('removeItem')}</button>
    </div>
  );
}

'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import {
  Controller,
  useFieldArray,
  useWatch,
  type Control,
  type FieldError,
  type FieldErrors,
  type UseFormSetValue,
} from 'react-hook-form';
import { Plus, Trash2 } from 'lucide-react';
import Pagination from '../../../products/components/Pagination';
import { useAdminProducts } from '../../products/hooks/useAdminProducts';
import type { AdminProduct } from '../../products/products.types';
import { useOfferProductVariants } from '../hooks/useOfferProductVariants';
import type { OfferFormValues } from '../schemas/offer';

type PackageItemErrors = FieldError & {
  productId?: FieldError;
  variantId?: FieldError;
  quantity?: FieldError;
};

interface OfferPackageItemsFieldProps {
  control: Control<OfferFormValues>;
  setValue: UseFormSetValue<OfferFormValues>;
  errors?: FieldErrors<OfferFormValues>['packageItems'];
  errorText: (message?: string) => string | null;
}

const combinationKey = (productId: string, variantId: string | null | undefined) =>
  `${productId.trim()}::${variantId?.trim() || 'null'}`;

export function OfferPackageItemsField({
  control,
  setValue,
  errors,
  errorText,
}: OfferPackageItemsFieldProps) {
  const locale = useLocale();
  const t = useTranslations('AdminOffers');
  const [page, setPage] = useState(1);
  const query = useAdminProducts(page);
  const products = query.data?.items ?? [];
  const totalPages = Math.max(
    1,
    Math.ceil((query.data?.totalCount ?? 0) / (query.data?.pageSize ?? 20)),
  );

  const { fields, append, remove } = useFieldArray({
    control,
    name: 'packageItems',
  });

  const watchedItems = useWatch({ control, name: 'packageItems' }) ?? [];
  const itemErrorsList = Array.isArray(errors) ? (errors as PackageItemErrors[]) : [];

  const getTakenCombinations = (currentIndex: number) => {
    const taken = new Set<string>();
    watchedItems.forEach((item, index) => {
      if (index === currentIndex || !item?.productId?.trim()) return;
      taken.add(combinationKey(item.productId, item.variantId));
    });
    return taken;
  };

  return (
    <fieldset className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <legend className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
          {t('packageItems')}
        </legend>
        <span className="text-xs text-gray-500">
          {t('selectedPackageItems', { count: fields.length })}
        </span>
      </div>

      {fields.length === 0 ? (
        <p className="rounded-2xl border border-dashed border-gray-200 bg-gray-50 px-4 py-5 text-center text-sm text-gray-400">
          {t('noPackageItems')}
        </p>
      ) : (
        <div className="space-y-3">
          {fields.map((field, index) => {
            const watchedItem = watchedItems[index];
            const currentProductId = watchedItem?.productId ?? field.productId ?? '';
            const currentVariantId = watchedItem?.variantId ?? field.variantId ?? null;
            const takenCombinations = getTakenCombinations(index);
            const itemErrors = itemErrorsList[index];

            return (
              <PackageItemRow
                key={field.id}
                control={control}
                setValue={setValue}
                index={index}
                productId={currentProductId}
                variantId={currentVariantId}
                takenCombinations={takenCombinations}
                products={products}
                locale={locale}
                errors={itemErrors}
                errorText={errorText}
                onRemove={() => remove(index)}
              />
            );
          })}
        </div>
      )}

      <button
        type="button"
        onClick={() => append({ productId: '', variantId: null, quantity: 1 })}
        className="inline-flex items-center gap-2 rounded-xl bg-gray-100 px-4 py-2.5 text-sm font-bold text-gray-700 transition hover:bg-gray-200"
      >
        <Plus size={16} />
        {t('addPackageItem')}
      </button>

      {query.isError ? (
        <div className="text-xs text-red-500">
          <span>{t('productsError')}</span>{' '}
          <button
            type="button"
            onClick={() => void query.refetch()}
            className="font-bold hover:underline"
          >
            {t('tryAgain')}
          </button>
        </div>
      ) : null}

      {products.length > 0 && (
        <Pagination page={page} totalPages={totalPages} onChange={setPage} />
      )}
    </fieldset>
  );
}

function PackageItemRow({
  control,
  setValue,
  index,
  productId,
  variantId,
  takenCombinations,
  products,
  locale,
  errors,
  errorText,
  onRemove,
}: {
  control: Control<OfferFormValues>;
  setValue: UseFormSetValue<OfferFormValues>;
  index: number;
  productId: string;
  variantId: string | null;
  takenCombinations: Set<string>;
  products: AdminProduct[];
  locale: string;
  errors?: PackageItemErrors;
  errorText: (message?: string) => string | null;
  onRemove: () => void;
}) {
  const t = useTranslations('AdminOffers');
  const variantsQuery = useOfferProductVariants(productId);
  const variants = variantsQuery.data?.variants ?? [];
  const detail = variantsQuery.data;

  const localizedName = (product: { name: string; nameAr?: string | null; nameEn?: string | null }) =>
    locale === 'ar' ? product.nameAr || product.name : product.nameEn || product.name;

  const currentProduct = products.find((product) => product.id === productId);
  const fallbackProductLabel = detail
    ? localizedName(detail)
    : variantsQuery.isLoading
      ? t('loadingProducts')
      : productId;

  const hasMatchingVariant = !variantId || variants.some((variant) => variant.id === variantId);
  const isAnyVariantTaken =
    Boolean(productId) && takenCombinations.has(combinationKey(productId, null));

  const inputClass =
    'w-full min-w-0 rounded-xl border-0 bg-white p-3 text-sm outline-none ring-1 ring-gray-200 focus:ring-2 focus:ring-loly-sky';

  const productError = errorText(errors?.productId?.message);
  const variantError = errorText(errors?.variantId?.message);
  const quantityError = errorText(errors?.quantity?.message);

  return (
    <div className="rounded-2xl border border-gray-100 bg-gray-50 p-3">
      <div className="grid grid-cols-1 items-start gap-3 sm:grid-cols-[2fr_2fr_1fr_auto]">
        <label className="block min-w-0 space-y-1">
          <span className="block px-1 text-[10px] font-bold uppercase tracking-widest text-gray-400">
            {t('packageProduct')}
          </span>
          <Controller
            control={control}
            name={`packageItems.${index}.productId`}
            render={({ field }) => (
              <select
                aria-label={t('packageProduct')}
                className={inputClass}
                value={field.value ?? ''}
                onBlur={field.onBlur}
                onChange={(event) => {
                  const nextProductId = event.target.value;
                  field.onChange(nextProductId);
                  setValue(`packageItems.${index}.variantId`, null, {
                    shouldDirty: true,
                    shouldValidate: false,
                  });
                }}
              >
                <option value="">{t('selectProduct')}</option>
                {productId && !currentProduct && (
                  <option value={productId}>{fallbackProductLabel}</option>
                )}
                {products.map((product) => (
                  <option key={product.id} value={product.id}>
                    {localizedName(product)}
                    {!product.isActive ? ` (${t('inactive')})` : ''}
                  </option>
                ))}
              </select>
            )}
          />
          {productError && (
            <span className="block px-1 text-xs text-red-500">{productError}</span>
          )}
        </label>

        <label className="block min-w-0 space-y-1">
          <span className="block px-1 text-[10px] font-bold uppercase tracking-widest text-gray-400">
            {t('variant')}
          </span>
          <Controller
            control={control}
            name={`packageItems.${index}.variantId`}
            render={({ field }) => (
              <select
                aria-label={t('variant')}
                className={inputClass}
                value={field.value ?? ''}
                disabled={!productId || variantsQuery.isLoading}
                onBlur={field.onBlur}
                onChange={(event) => {
                  field.onChange(event.target.value ? event.target.value : null);
                }}
              >
                <option value="" disabled={isAnyVariantTaken && field.value !== null}>
                  {t('anyVariant')}
                  {isAnyVariantTaken && field.value !== null ? ` (${t('alreadyAdded')})` : ''}
                </option>
                {variantId && !hasMatchingVariant && (
                  <option value={variantId}>
                    {variantsQuery.isLoading ? t('loadingVariants') : variantId}
                  </option>
                )}
                {variants.map((variant) => {
                  const label = [variant.size, variant.color].filter(Boolean).join(' / ') || variant.sku;
                  const isTaken =
                    Boolean(productId) &&
                    takenCombinations.has(combinationKey(productId, variant.id));
                  return (
                    <option
                      key={variant.id}
                      value={variant.id}
                      disabled={isTaken && field.value !== variant.id}
                    >
                      {label}
                      {isTaken && field.value !== variant.id ? ` (${t('alreadyAdded')})` : ''}
                    </option>
                  );
                })}
              </select>
            )}
          />
          {variantsQuery.isError && (
            <span className="block px-1 text-xs text-red-500">
              {t('variantsError')}{' '}
              <button
                type="button"
                onClick={() => void variantsQuery.refetch()}
                className="font-bold hover:underline"
              >
                {t('tryAgain')}
              </button>
            </span>
          )}
          {variantError && (
            <span className="block px-1 text-xs text-red-500">{variantError}</span>
          )}
        </label>

        <label className="block min-w-0 space-y-1">
          <span className="block px-1 text-[10px] font-bold uppercase tracking-widest text-gray-400">
            {t('quantity')}
          </span>
          <Controller
            control={control}
            name={`packageItems.${index}.quantity`}
            render={({ field }) => (
              <input
                aria-label={t('quantity')}
                className={inputClass}
                type="number"
                min={1}
                step={1}
                value={field.value ?? ''}
                onBlur={field.onBlur}
                onChange={(event) => {
                  const raw = event.target.value;
                  field.onChange(raw === '' ? null : Number(raw));
                }}
              />
            )}
          />
          {quantityError && (
            <span className="block px-1 text-xs text-red-500">{quantityError}</span>
          )}
        </label>

        <div className="flex sm:pt-5">
          <button
            type="button"
            onClick={onRemove}
            aria-label={t('removeItem')}
            title={t('removeItem')}
            className="inline-flex w-full items-center justify-center gap-1 rounded-xl px-3 py-2.5 text-sm font-bold text-red-500 transition hover:bg-red-50 sm:w-auto"
          >
            <Trash2 size={15} />
            <span className="sm:sr-only">{t('removeItem')}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

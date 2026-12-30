'use client';

import { useEffect, useState } from 'react';
import { Dialog, DialogActions, DialogContent, DialogTitle } from '@mui/material';
import { useQuery } from '@tanstack/react-query';
import { useLocale, useTranslations } from 'next-intl';
import { FaPlus, FaTrash } from 'react-icons/fa';
import api from '../../../../axios/apiClient';
import { getAdminProductApi } from '../../products/api/product-actions';
import type { AdminProductsResponse, AdminProductVariant } from '../../products/products.types';
import {
  DISCOUNT_TYPE_CODE,
  OFFER_TYPE_CODE,
  type DiscountTypeCode,
  type OfferTypeCode,
} from '../../../offers/offers.types';
import { useCreateOffer, useUpdateOffer } from '../hooks/useAdminOffers';
import type { AdminOffer, OfferMutationBody, PackageOfferItemRequest } from '../offers.types';

function toLocalDateTimeInput(iso?: string): string {
  const date = iso ? new Date(iso) : new Date();
  if (Number.isNaN(date.getTime())) return '';
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}T${pad(date.getHours())}:${pad(date.getMinutes())}`;
}

function defaultEndDateTimeInput(): string {
  const nextWeek = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000);
  return toLocalDateTimeInput(nextWeek.toISOString());
}

function formatVariantOption(v: AdminProductVariant): string {
  const parts = [v.color, v.size].filter(Boolean).join(' / ');
  return parts ? `${parts} (${v.sku})` : v.sku;
}

const inputClass =
  'w-full rounded-2xl border border-gray-200 bg-white px-4 py-2.5 text-sm text-gray-800 focus:border-loly-sky focus:outline-none';

function PackageItemRow({
  item,
  products,
  isEn,
  onChange,
  onRemove,
  canRemove,
}: {
  item: PackageOfferItemRequest;
  products: { id: string; name: string; nameAr?: string; nameEn?: string }[];
  isEn: boolean;
  onChange: (next: PackageOfferItemRequest) => void;
  onRemove: () => void;
  canRemove: boolean;
}) {
  const t = useTranslations('AdminOffers');
  const { data: productDetails, isLoading: loadingVariants } = useQuery({
    queryKey: ['admin', 'products', 'detail-for-offer', item.productId],
    queryFn: ({ signal }) => getAdminProductApi(item.productId, signal),
    enabled: Boolean(item.productId),
    staleTime: 60_000,
  });

  const variants = productDetails?.variants ?? [];
  const isFixed = Boolean(item.variantId);

  return (
    <div className="rounded-2xl border border-gray-200 bg-gray-50/70 p-4 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span
          className={`inline-flex items-center rounded-full px-3 py-0.5 text-[11px] font-bold ${
            isFixed
              ? 'bg-loly-sky/15 text-loly-sky'
              : 'bg-loly-pink/25 text-loly-rose'
          }`}
        >
          {isFixed ? t('fixedVariantBadge') : t('customerSelectableBadge')}
        </span>

        {canRemove && (
          <button
            type="button"
            onClick={onRemove}
            className="inline-flex items-center gap-1 text-xs font-bold text-red-500 hover:text-red-700"
          >
            <FaTrash size={11} />
            {t('removeItem')}
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
        <div className="md:col-span-5 space-y-1">
          <label className="text-[11px] font-bold text-gray-500">
            {t('product')}
          </label>
          <select
            value={item.productId}
            onChange={(e) =>
              onChange({
                ...item,
                productId: e.target.value,
                variantId: null,
              })
            }
            className={inputClass}
          >
            <option value="">{t('selectProduct')}</option>
            {products.map((p) => (
              <option key={p.id} value={p.id}>
                {isEn ? p.nameEn || p.name : p.nameAr || p.name}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-5 space-y-1">
          <label className="text-[11px] font-bold text-gray-500">
            {t('variantOptional')}
          </label>
          <select
            value={item.variantId ?? ''}
            disabled={!item.productId || loadingVariants}
            onChange={(e) =>
              onChange({
                ...item,
                variantId: e.target.value ? e.target.value : null,
              })
            }
            className={`${inputClass} disabled:bg-gray-100 disabled:text-gray-400`}
          >
            <option value="">{t('unspecifiedVariantOption')}</option>
            {variants.map((v) => (
              <option key={v.id} value={v.id}>
                {formatVariantOption(v)}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2 space-y-1">
          <label className="text-[11px] font-bold text-gray-500">
            {t('quantity')}
          </label>
          <input
            type="number"
            min={1}
            value={item.quantity}
            onChange={(e) =>
              onChange({
                ...item,
                quantity: Math.max(1, Number(e.target.value) || 1),
              })
            }
            className={inputClass}
          />
        </div>
      </div>
    </div>
  );
}

export default function OfferFormDialog({
  offer,
  onClose,
}: {
  offer?: AdminOffer | null;
  onClose: () => void;
}) {
  const t = useTranslations('AdminOffers');
  const locale = useLocale();
  const isEn = locale === 'en';

  const { data: productsResponse } = useQuery({
    queryKey: ['admin', 'products', 'offer-picker'],
    queryFn: async ({ signal }) =>
      (
        await api.get<AdminProductsResponse>('admin/products', {
          params: { page: 1, pageSize: 100, includeDeleted: false },
          signal,
        })
      ).data,
    staleTime: 60_000,
  });

  const products = productsResponse?.items ?? [];

  const [type, setType] = useState<OfferTypeCode>(
    offer ? OFFER_TYPE_CODE[offer.type] : OFFER_TYPE_CODE.PackagePrice
  );
  const [name, setName] = useState(offer?.name ?? '');
  const [description, setDescription] = useState(offer?.description ?? '');
  const [startAt, setStartAt] = useState(() => toLocalDateTimeInput(offer?.startAt));
  const [endAt, setEndAt] = useState(() =>
    offer?.endAt ? toLocalDateTimeInput(offer.endAt) : defaultEndDateTimeInput()
  );
  const [isActive, setIsActive] = useState(offer?.isActive ?? true);
  const [isFeatured, setIsFeatured] = useState(offer?.isFeatured ?? false);

  const [discountType, setDiscountType] = useState<DiscountTypeCode>(
    offer?.discountType ? DISCOUNT_TYPE_CODE[offer.discountType] : DISCOUNT_TYPE_CODE.Percentage
  );
  const [discountValue, setDiscountValue] = useState<string>(
    offer?.discountValue !== null && offer?.discountValue !== undefined
      ? String(offer.discountValue)
      : ''
  );
  const [payQuantity, setPayQuantity] = useState<string>(
    offer?.payQuantity !== null && offer?.payQuantity !== undefined
      ? String(offer.payQuantity)
      : '2'
  );
  const [freeQuantity, setFreeQuantity] = useState<string>(
    offer?.freeQuantity !== null && offer?.freeQuantity !== undefined
      ? String(offer.freeQuantity)
      : '1'
  );
  const [packagePrice, setPackagePrice] = useState<string>(
    offer?.packagePrice !== null && offer?.packagePrice !== undefined
      ? String(offer.packagePrice)
      : ''
  );
  const [productIds, setProductIds] = useState<string[]>(offer?.productIds ?? []);
  const [packageItems, setPackageItems] = useState<PackageOfferItemRequest[]>(() =>
    offer?.packageItems?.length
      ? offer.packageItems.map((item) => ({
          productId: item.productId,
          variantId: item.variantId ?? null,
          quantity: item.quantity,
        }))
      : [{ productId: '', variantId: null, quantity: 1 }]
  );
  const [validationError, setValidationError] = useState<string | null>(null);

  useEffect(() => {
    setValidationError(null);
  }, [type]);

  const createOffer = useCreateOffer();
  const updateOffer = useUpdateOffer();
  const isPending = createOffer.isPending || updateOffer.isPending;

  const toggleProductId = (id: string) => {
    setProductIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setValidationError(null);

    if (!name.trim()) {
      setValidationError(t('errorNameRequired'));
      return;
    }
    if (!startAt || !endAt || new Date(endAt) <= new Date(startAt)) {
      setValidationError(t('errorInvalidDates'));
      return;
    }

    let body: OfferMutationBody;

    if (type === OFFER_TYPE_CODE.PackagePrice) {
      const priceNum = Number(packagePrice);
      const validItems = packageItems.filter((item) => Boolean(item.productId));
      if (!priceNum || priceNum <= 0) {
        setValidationError(t('errorPackagePriceRequired'));
        return;
      }
      if (validItems.length === 0) {
        setValidationError(t('errorPackageItemsRequired'));
        return;
      }

      body = {
        type,
        name: name.trim(),
        description: description.trim() || null,
        startAt: new Date(startAt).toISOString(),
        endAt: new Date(endAt).toISOString(),
        isFeatured,
        isActive,
        discountType: null,
        discountValue: null,
        payQuantity: null,
        freeQuantity: null,
        packagePrice: priceNum,
        productIds: [],
        packageItems: validItems.map((item) => ({
          productId: item.productId,
          variantId: item.variantId || null,
          quantity: Math.max(1, item.quantity),
        })),
      };
    } else if (type === OFFER_TYPE_CODE.BuyGet) {
      const pay = Number(payQuantity);
      const free = Number(freeQuantity);
      if (!pay || pay < 1 || !free || free < 1) {
        setValidationError(t('errorBuyGetRequired'));
        return;
      }

      body = {
        type,
        name: name.trim(),
        description: description.trim() || null,
        startAt: new Date(startAt).toISOString(),
        endAt: new Date(endAt).toISOString(),
        isFeatured,
        isActive,
        discountType: null,
        discountValue: null,
        payQuantity: pay,
        freeQuantity: free,
        packagePrice: null,
        productIds,
        packageItems: [],
      };
    } else {
      const val = Number(discountValue);
      if (!val || val <= 0) {
        setValidationError(t('errorDiscountRequired'));
        return;
      }

      body = {
        type,
        name: name.trim(),
        description: description.trim() || null,
        startAt: new Date(startAt).toISOString(),
        endAt: new Date(endAt).toISOString(),
        isFeatured,
        isActive,
        discountType,
        discountValue: val,
        payQuantity: null,
        freeQuantity: null,
        packagePrice: null,
        productIds,
        packageItems: [],
      };
    }

    if (offer) {
      updateOffer.mutate({ id: offer.id, body }, { onSuccess: onClose });
    } else {
      createOffer.mutate(body, { onSuccess: onClose });
    }
  };

  return (
    <Dialog open onClose={isPending ? undefined : onClose} fullWidth maxWidth="md">
      <form
        onSubmit={handleSubmit}
        dir={isEn ? 'ltr' : 'rtl'}
        className="flex flex-col min-h-0 text-start"
      >
        <DialogTitle className="font-serif font-bold">
          {offer ? t('editOffer') : t('createNewOffer')}
        </DialogTitle>

        <DialogContent dividers className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-500">{t('offerType')}</label>
              <select
                value={type}
                onChange={(e) => setType(Number(e.target.value) as OfferTypeCode)}
                className={inputClass}
              >
                <option value={OFFER_TYPE_CODE.PackagePrice}>{t('typePackage')}</option>
                <option value={OFFER_TYPE_CODE.BuyGet}>{t('typeBuyGet')}</option>
                <option value={OFFER_TYPE_CODE.ProductDiscount}>{t('typeDiscount')}</option>
              </select>
            </div>

            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-500">{t('offerName')}</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t('offerNamePlaceholder')}
                className={inputClass}
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-xs font-bold text-gray-500">{t('description')}</label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={2}
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-500">{t('startAt')}</label>
              <input
                type="datetime-local"
                value={startAt}
                onChange={(e) => setStartAt(e.target.value)}
                className={inputClass}
              />
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-500">{t('endAt')}</label>
              <input
                type="datetime-local"
                value={endAt}
                onChange={(e) => setEndAt(e.target.value)}
                className={inputClass}
              />
            </div>
          </div>

          {type === OFFER_TYPE_CODE.PackagePrice && (
            <div className="space-y-4">
              <div className="space-y-1 max-w-xs">
                <label className="text-xs font-bold text-gray-500">
                  {t('packagePriceEgp')}
                </label>
                <input
                  type="number"
                  step="0.01"
                  min={0}
                  value={packagePrice}
                  onChange={(e) => setPackagePrice(e.target.value)}
                  className={inputClass}
                />
              </div>

              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-gray-800">
                      {t('packageProducts')}
                    </h3>
                    <p className="text-xs text-gray-500">
                      {t('packageProductsHint')}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      setPackageItems((prev) => [
                        ...prev,
                        { productId: '', variantId: null, quantity: 1 },
                      ])
                    }
                    className="inline-flex items-center gap-1.5 rounded-full bg-loly-sky/15 px-4 py-2 text-xs font-bold text-loly-sky hover:bg-loly-sky hover:text-white transition-colors"
                  >
                    <FaPlus size={11} />
                    {t('addPackageProduct')}
                  </button>
                </div>

                {packageItems.map((item, index) => (
                  <PackageItemRow
                    key={index}
                    item={item}
                    products={products}
                    isEn={isEn}
                    canRemove={packageItems.length > 1}
                    onChange={(next) =>
                      setPackageItems((prev) =>
                        prev.map((row, idx) => (idx === index ? next : row))
                      )
                    }
                    onRemove={() =>
                      setPackageItems((prev) => prev.filter((_, idx) => idx !== index))
                    }
                  />
                ))}
              </div>
            </div>
          )}

          {type === OFFER_TYPE_CODE.BuyGet && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500">{t('payQuantity')}</label>
                <input
                  type="number"
                  min={1}
                  value={payQuantity}
                  onChange={(e) => setPayQuantity(e.target.value)}
                  className={inputClass}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500">{t('freeQuantity')}</label>
                <input
                  type="number"
                  min={1}
                  value={freeQuantity}
                  onChange={(e) => setFreeQuantity(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
          )}

          {type === OFFER_TYPE_CODE.ProductDiscount && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500">{t('discountType')}</label>
                <select
                  value={discountType}
                  onChange={(e) =>
                    setDiscountType(Number(e.target.value) as DiscountTypeCode)
                  }
                  className={inputClass}
                >
                  <option value={DISCOUNT_TYPE_CODE.Percentage}>{t('percentage')}</option>
                  <option value={DISCOUNT_TYPE_CODE.FixedAmount}>{t('fixedAmount')}</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500">{t('discountValue')}</label>
                <input
                  type="number"
                  step="0.01"
                  min={0}
                  value={discountValue}
                  onChange={(e) => setDiscountValue(e.target.value)}
                  className={inputClass}
                />
              </div>
            </div>
          )}

          {type !== OFFER_TYPE_CODE.PackagePrice && (
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-500">
                {t('eligibleProducts')}
              </label>
              <div className="max-h-44 overflow-y-auto rounded-2xl border border-gray-200 p-3 grid grid-cols-1 sm:grid-cols-2 gap-2">
                {products.map((p) => (
                  <label
                    key={p.id}
                    className="flex items-center gap-2 text-xs text-gray-700 cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={productIds.includes(p.id)}
                      onChange={() => toggleProductId(p.id)}
                    />
                    <span className="truncate">
                      {isEn ? p.nameEn || p.name : p.nameAr || p.name}
                    </span>
                  </label>
                ))}
              </div>
            </div>
          )}

          <div className="flex flex-wrap gap-6 pt-2">
            <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
              <input
                type="checkbox"
                checked={isActive}
                onChange={(e) => setIsActive(e.target.checked)}
              />
              {t('active')}
            </label>
            <label className="flex items-center gap-2 text-sm text-gray-700 cursor-pointer">
              <input
                type="checkbox"
                checked={isFeatured}
                onChange={(e) => setIsFeatured(e.target.checked)}
              />
              {t('featured')}
            </label>
          </div>

          {validationError && (
            <p role="alert" className="text-xs font-bold text-red-500">
              {validationError}
            </p>
          )}
        </DialogContent>

        <DialogActions>
          <button
            type="button"
            onClick={onClose}
            disabled={isPending}
            className="px-5 py-2.5 text-sm font-bold text-gray-400"
          >
            {t('cancel')}
          </button>
          <button
            type="submit"
            disabled={isPending}
            className="rounded-2xl bg-gray-900 px-6 py-2.5 text-sm font-bold text-white hover:bg-loly-rose disabled:opacity-60 transition-colors"
          >
            {isPending ? t('saving') : offer ? t('updateOffer') : t('createOffer')}
          </button>
        </DialogActions>
      </form>
    </Dialog>
  );
}

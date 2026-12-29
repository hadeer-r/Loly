'use client';

import { useTranslations } from 'next-intl';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm, useWatch } from 'react-hook-form';
import { X } from 'lucide-react';
import { DiscountType, OfferType, type AdminOfferDetails } from '../offers.types';
import { useAdminOfferDetails } from '../hooks/useAdminOfferDetails';
import { useCreateAdminOffer } from '../hooks/useCreateAdminOffer';
import { useUpdateAdminOffer } from '../hooks/useUpdateAdminOffer';
import { offerSchema, type OfferFormValues } from '../schemas/offer';
import {
  OFFER_TYPE_RESPONSE_TO_REQUEST,
  OFFER_TYPE_TRANSLATION_KEY,
  toDiscountTypeEnum,
} from '../utils/offer-type';
import { toOfferBody } from '../utils/to-body';
import { OfferProductSelector } from './OfferProductSelector';
import { OfferPackageItemsField } from './OfferPackageItemsField';

const validationTranslations: Record<string, string> = {
  nameRequired: 'validation.nameRequired',
  nameTooLong: 'validation.nameTooLong',
  descriptionTooLong: 'validation.descriptionTooLong',
  startRequired: 'validation.startRequired',
  invalidDate: 'validation.invalidDate',
  endMustBeAfterStart: 'validation.endMustBeAfterStart',
  numberRequired: 'validation.numberRequired',
  twoDecimals: 'validation.twoDecimals',
  discountTypeRequired: 'validation.discountTypeRequired',
  discountValuePositive: 'validation.discountValuePositive',
  percentageMaximum: 'validation.percentageMaximum',
  productRequired: 'validation.productRequired',
  duplicateProduct: 'validation.duplicateProduct',
  payQuantityMinimum: 'validation.payQuantityMinimum',
  freeQuantityMinimum: 'validation.freeQuantityMinimum',
  freeQuantityBelowPay: 'validation.freeQuantityBelowPay',
  packagePriceNonNegative: 'validation.packagePriceNonNegative',
  packageItemRequired: 'validation.packageItemRequired',
  quantityMinimum: 'validation.quantityMinimum',
  duplicatePackageItem: 'validation.duplicatePackageItem',
};

function toLocalDateTimeInput(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return '';
  return new Date(date.getTime() - date.getTimezoneOffset() * 60_000).toISOString().slice(0, 16);
}

function toOptionalNumber(value: unknown): number | null {
  if (value === '' || value === null || value === undefined) return null;
  return Number(value);
}

function toFormValues(offer?: AdminOfferDetails): OfferFormValues {
  const now = new Date();
  const end = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
  const numericType = offer
    ? (OFFER_TYPE_RESPONSE_TO_REQUEST[offer.type] ?? OfferType.ProductDiscount)
    : OfferType.ProductDiscount;
  return {
    type: numericType,
    name: offer?.name ?? '',
    description: offer?.description ?? '',
    startAt: toLocalDateTimeInput(offer?.startAt ?? now.toISOString()),
    endAt: toLocalDateTimeInput(offer?.endAt ?? end.toISOString()),
    isFeatured: offer?.isFeatured ?? false,
    isActive: offer?.isActive ?? true,
    discountType: offer ? toDiscountTypeEnum(offer.discountType) : DiscountType.Percentage,
    discountValue: offer?.discountValue ?? 10,
    payQuantity: offer?.payQuantity ?? 2,
    freeQuantity: offer?.freeQuantity ?? 1,
    packagePrice: offer?.packagePrice ?? 0,
    productIds: offer?.productIds ? Array.from(new Set(offer.productIds.filter(Boolean))) : [],
    packageItems: offer?.packageItems
      ? offer.packageItems.map((item) => ({
          productId: item.productId,
          variantId: item.variantId?.trim() || null,
          quantity: item.quantity,
        }))
      : [],
  };
}

function OfferDialogFrame({
  title,
  onClose,
  children,
}: {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}) {
  const t = useTranslations('AdminOffers');
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/40 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="admin-offer-dialog-title"
        className="w-full max-w-2xl overflow-hidden rounded-[2rem] bg-white shadow-2xl"
      >
        <header className="flex items-center justify-between border-b border-gray-100 bg-gray-50 px-7 py-5">
          <h2 id="admin-offer-dialog-title" className="font-serif text-xl font-bold text-loly-rose">
            {title}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label={t('closeDialog')}
            className="rounded-full bg-white p-2.5 text-gray-400 shadow-sm transition hover:text-loly-rose"
          >
            <X size={18} />
          </button>
        </header>
        {children}
      </section>
    </div>
  );
}

function OfferForm({ offer, onClose }: { offer?: AdminOfferDetails; onClose: () => void }) {
  const t = useTranslations('AdminOffers');
  const form = useForm<OfferFormValues>({
    resolver: zodResolver(offerSchema),
    defaultValues: toFormValues(offer),
  });
  const createMutation = useCreateAdminOffer(form.setError);
  const updateMutation = useUpdateAdminOffer(form.setError);
  const isPending = createMutation.isPending || updateMutation.isPending;
  const type = useWatch({ control: form.control, name: 'type' });

  const errorText = (message?: string) => {
    if (!message) return null;
    const key = validationTranslations[message];
    return key ? t(key) : message;
  };

  const numberInput = (
    key: 'discountValue' | 'payQuantity' | 'freeQuantity' | 'packagePrice',
    min: number,
    step: string,
  ) => ({
    ...form.register(key, { setValueAs: toOptionalNumber }),
    type: 'number',
    min,
    step,
    className:
      'w-full rounded-2xl border-0 bg-gray-50 p-4 font-medium outline-none focus:ring-2 focus:ring-loly-sky',
  });

  const submit = form.handleSubmit((values) => {
    const body = toOfferBody(values);
    if (offer) {
      updateMutation.mutate({ id: offer.id, body }, { onSuccess: onClose });
    } else {
      createMutation.mutate(body, { onSuccess: onClose });
    }
  });

  const packageItemsErrorMessage =
    form.formState.errors.packageItems?.message ??
    form.formState.errors.packageItems?.root?.message;

  return (
    <form onSubmit={submit} noValidate className="max-h-[80vh] space-y-5 overflow-y-auto p-7 text-start">
      <label className="block space-y-2">
        <span className="block px-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">
          {t('offerType')}
        </span>
        {offer ? (
          <>
            <input type="hidden" {...form.register('type', { setValueAs: Number })} />
            <div className="rounded-2xl bg-gray-100 p-4 font-medium text-gray-600">
              {OFFER_TYPE_TRANSLATION_KEY[offer.type]
                ? t(OFFER_TYPE_TRANSLATION_KEY[offer.type])
                : offer.type}
            </div>
          </>
        ) : (
          <select
            {...form.register('type', {
              setValueAs: Number,
              onChange: () => {
                form.clearErrors();
              },
            })}
            className="w-full rounded-2xl border-0 bg-gray-50 p-4 font-medium outline-none focus:ring-2 focus:ring-loly-sky"
          >
            <option value={OfferType.ProductDiscount}>{t('types.productDiscount')}</option>
            <option value={OfferType.BuyGet}>{t('types.buyGet')}</option>
            <option value={OfferType.PackagePrice}>{t('types.packagePrice')}</option>
          </select>
        )}
      </label>

      <label className="block space-y-2">
        <span className="block px-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">
          {t('name')}
        </span>
        <input
          {...form.register('name')}
          maxLength={300}
          className="w-full rounded-2xl border-0 bg-gray-50 p-4 font-medium outline-none focus:ring-2 focus:ring-loly-sky"
        />
        {errorText(form.formState.errors.name?.message) && (
          <span className="block px-2 text-xs text-red-500">
            {errorText(form.formState.errors.name?.message)}
          </span>
        )}
      </label>

      <label className="block space-y-2">
        <span className="block px-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">
          {t('descriptionLabel')}
        </span>
        <textarea
          {...form.register('description')}
          maxLength={5000}
          rows={3}
          className="w-full rounded-2xl border-0 bg-gray-50 p-4 font-medium outline-none focus:ring-2 focus:ring-loly-sky"
        />
        {errorText(form.formState.errors.description?.message) && (
          <span className="block px-2 text-xs text-red-500">
            {errorText(form.formState.errors.description?.message)}
          </span>
        )}
      </label>

      {type === OfferType.ProductDiscount && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="block space-y-2">
            <span className="block px-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">
              {t('discountType')}
            </span>
            <select
              {...form.register('discountType', { setValueAs: toOptionalNumber })}
              className="w-full rounded-2xl border-0 bg-gray-50 p-4 font-medium outline-none focus:ring-2 focus:ring-loly-sky"
            >
              <option value={DiscountType.Percentage}>{t('discountTypes.percentage')}</option>
              <option value={DiscountType.FixedAmount}>{t('discountTypes.fixedAmount')}</option>
            </select>
            {errorText(form.formState.errors.discountType?.message) && (
              <span className="block px-2 text-xs text-red-500">
                {errorText(form.formState.errors.discountType?.message)}
              </span>
            )}
          </label>
          <label className="block space-y-2">
            <span className="block px-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">
              {t('discountValue')}
            </span>
            <input {...numberInput('discountValue', 0.01, '0.01')} />
            {errorText(form.formState.errors.discountValue?.message) && (
              <span className="block px-2 text-xs text-red-500">
                {errorText(form.formState.errors.discountValue?.message)}
              </span>
            )}
          </label>
        </div>
      )}

      {type === OfferType.BuyGet && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="block space-y-2">
            <span className="block px-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">
              {t('payQuantity')}
            </span>
            <input {...numberInput('payQuantity', 2, '1')} />
            {errorText(form.formState.errors.payQuantity?.message) && (
              <span className="block px-2 text-xs text-red-500">
                {errorText(form.formState.errors.payQuantity?.message)}
              </span>
            )}
          </label>
          <label className="block space-y-2">
            <span className="block px-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">
              {t('freeQuantity')}
            </span>
            <input {...numberInput('freeQuantity', 1, '1')} />
            {errorText(form.formState.errors.freeQuantity?.message) && (
              <span className="block px-2 text-xs text-red-500">
                {errorText(form.formState.errors.freeQuantity?.message)}
              </span>
            )}
          </label>
        </div>
      )}

      {type === OfferType.PackagePrice && (
        <label className="block space-y-2">
          <span className="block px-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">
            {t('packagePrice')}
          </span>
          <input {...numberInput('packagePrice', 0, '0.01')} />
          {errorText(form.formState.errors.packagePrice?.message) && (
            <span className="block px-2 text-xs text-red-500">
              {errorText(form.formState.errors.packagePrice?.message)}
            </span>
          )}
        </label>
      )}

      {(type === OfferType.ProductDiscount || type === OfferType.BuyGet) && (
        <>
          <Controller
            control={form.control}
            name="productIds"
            render={({ field }) => (
              <OfferProductSelector selectedProductIds={field.value} onChange={field.onChange} />
            )}
          />
          {errorText(form.formState.errors.productIds?.message) && (
            <p className="text-xs text-red-500">
              {errorText(form.formState.errors.productIds?.message)}
            </p>
          )}
        </>
      )}

      {type === OfferType.PackagePrice && (
        <>
          <OfferPackageItemsField
            control={form.control}
            setValue={form.setValue}
            errors={form.formState.errors.packageItems}
            errorText={errorText}
          />
          {errorText(packageItemsErrorMessage) && (
            <p className="text-xs text-red-500">{errorText(packageItemsErrorMessage)}</p>
          )}
        </>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="block space-y-2">
          <span className="block px-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">
            {t('startAt')}
          </span>
          <input
            type="datetime-local"
            {...form.register('startAt')}
            className="w-full rounded-2xl border-0 bg-gray-50 p-4 font-medium outline-none focus:ring-2 focus:ring-loly-sky"
          />
          {errorText(form.formState.errors.startAt?.message) && (
            <span className="block px-2 text-xs text-red-500">
              {errorText(form.formState.errors.startAt?.message)}
            </span>
          )}
        </label>
        <label className="block space-y-2">
          <span className="block px-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">
            {t('endAt')}
          </span>
          <input
            type="datetime-local"
            {...form.register('endAt')}
            className="w-full rounded-2xl border-0 bg-gray-50 p-4 font-medium outline-none focus:ring-2 focus:ring-loly-sky"
          />
          {errorText(form.formState.errors.endAt?.message) && (
            <span className="block px-2 text-xs text-red-500">
              {errorText(form.formState.errors.endAt?.message)}
            </span>
          )}
        </label>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="flex items-center gap-3 rounded-xl bg-gray-50 px-4 py-3 text-sm font-semibold text-gray-600">
          <input type="checkbox" {...form.register('isFeatured')} className="h-4 w-4 accent-loly-sky" />
          {t('featured')}
        </label>
        <label className="flex items-center gap-3 rounded-xl bg-gray-50 px-4 py-3 text-sm font-semibold text-gray-600">
          <input type="checkbox" {...form.register('isActive')} className="h-4 w-4 accent-loly-sky" />
          {t('active')}
        </label>
      </div>

      {form.formState.errors.root?.message && (
        <p role="alert" className="text-sm text-red-500">
          {form.formState.errors.root.message}
        </p>
      )}
      {form.formState.errors.type?.message && (
        <p role="alert" className="text-sm text-red-500">
          {form.formState.errors.type.message}
        </p>
      )}

      <div className="flex gap-3 border-t border-gray-100 pt-5">
        <button
          type="button"
          onClick={onClose}
          disabled={isPending}
          className="flex-1 rounded-xl border border-gray-100 bg-white py-3 font-bold text-gray-500 hover:bg-gray-50 disabled:opacity-60"
        >
          {t('cancel')}
        </button>
        <button
          type="submit"
          disabled={isPending}
          className="flex-1 rounded-xl bg-gray-900 py-3 font-bold text-white transition hover:bg-loly-rose disabled:opacity-60"
        >
          {isPending ? t('saving') : offer ? t('saveChanges') : t('createOffer')}
        </button>
      </div>
    </form>
  );
}

export function OfferFormDialog({ offerId, onClose }: { offerId?: string; onClose: () => void }) {
  const t = useTranslations('AdminOffers');
  const details = useAdminOfferDetails(offerId ?? '', Boolean(offerId));

  if (offerId && !details.data) {
    return (
      <OfferDialogFrame title={t('editOffer')} onClose={onClose}>
        <div className="p-8 text-center">
          {details.isError ? (
            <>
              <p className="text-sm text-red-500">{t('detailsError')}</p>
              <button
                type="button"
                onClick={() => void details.refetch()}
                className="mt-2 text-sm font-bold text-loly-sky hover:underline"
              >
                {t('tryAgain')}
              </button>
            </>
          ) : (
            <p className="text-sm text-gray-400">{t('loadingOffer')}</p>
          )}
        </div>
      </OfferDialogFrame>
    );
  }

  const offer = details.data;
  return (
    <OfferDialogFrame title={offer ? t('editOffer') : t('createOffer')} onClose={onClose}>
      <OfferForm key={offer?.id ?? 'create'} offer={offer} onClose={onClose} />
    </OfferDialogFrame>
  );
}

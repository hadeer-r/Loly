'use client';

import { useTranslations } from 'next-intl';
import { zodResolver } from '@hookform/resolvers/zod';
import { Controller, useForm } from 'react-hook-form';
import { X } from 'lucide-react';
import { useAdminOfferDetails } from '../hooks/useAdminOfferDetails';
import { useCreateAdminOffer } from '../hooks/useCreateAdminOffer';
import { useUpdateAdminOffer } from '../hooks/useUpdateAdminOffer';
import { offerSchema, type OfferFormValues } from '../schemas/offer';
import { OfferProductSelector } from './OfferProductSelector';
import type { AdminOfferDetails, OfferWriteRequest } from '../offers.types';

const validationTranslations = {
  titleRequired: 'validation.titleRequired',
  discountWholeNumber: 'validation.discountWholeNumber',
  discountMinimum: 'validation.discountMinimum',
  discountMaximum: 'validation.discountMaximum',
  endDateRequired: 'validation.endDateRequired',
  productRequired: 'validation.productRequired',
} as const;

interface OfferFormDialogProps {
  offerId?: string;
  onClose: () => void;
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
          <h2
            id="admin-offer-dialog-title"
            className="font-serif text-xl font-bold text-loly-rose"
          >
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

function toFormValues(offer?: AdminOfferDetails): OfferFormValues {
  return {
    title: offer?.title ?? '',
    discountPercent: offer?.discountPercent ?? 10,
    endDate: offer?.endDate?.slice(0, 10) ?? '',
    isActive: offer?.isActive ?? true,
    productIds: offer?.productIds ?? [],
  };
}

function OfferForm({
  offer,
  onClose,
}: {
  offer?: AdminOfferDetails;
  onClose: () => void;
}) {
  const t = useTranslations('AdminOffers');
  const form = useForm<OfferFormValues>({
    resolver: zodResolver(offerSchema),
    defaultValues: toFormValues(offer),
  });
  const createMutation = useCreateAdminOffer();
  const updateMutation = useUpdateAdminOffer();
  const isPending = createMutation.isPending || updateMutation.isPending;
  const validationMessage = (message: string) => {
    const key = validationTranslations[message as keyof typeof validationTranslations];
    return key ? t(key) : message;
  };

  const submit = form.handleSubmit((values) => {
    const body: OfferWriteRequest = {
      ...values,
      title: values.title.trim(),
    };

    if (offer) {
      updateMutation.mutate(
        { id: offer.id, body },
        { onSuccess: onClose },
      );
      return;
    }

    createMutation.mutate(body, { onSuccess: onClose });
  });

  return (
    <form onSubmit={submit} noValidate className="max-h-[80vh] space-y-5 overflow-y-auto p-7 text-start">
      <label className="block space-y-2">
        <span className="block px-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">
          {t('titleLabel')}
        </span>
        <input
          {...form.register('title')}
          className="w-full rounded-2xl border-none bg-gray-50 p-4 font-medium outline-none focus:ring-2 focus:ring-loly-sky"
          placeholder={t('titlePlaceholder')}
        />
        {form.formState.errors.title?.message && (
          <span className="block px-2 text-xs text-red-500">
            {validationMessage(form.formState.errors.title.message)}
          </span>
        )}
      </label>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="block space-y-2">
          <span className="block px-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">
            {t('discountPercent')}
          </span>
          <input
            type="number"
            min={1}
            max={100}
            step={1}
            {...form.register('discountPercent', { valueAsNumber: true })}
            className="w-full rounded-2xl border-none bg-gray-50 p-4 font-medium outline-none focus:ring-2 focus:ring-loly-sky"
          />
          {form.formState.errors.discountPercent?.message && (
            <span className="block px-2 text-xs text-red-500">
              {validationMessage(form.formState.errors.discountPercent.message)}
            </span>
          )}
        </label>

        <label className="block space-y-2">
          <span className="block px-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">
            {t('endDate')}
          </span>
          <input
            type="date"
            {...form.register('endDate')}
            className="w-full rounded-2xl border-none bg-gray-50 p-4 font-medium outline-none focus:ring-2 focus:ring-loly-sky"
          />
          {form.formState.errors.endDate?.message && (
            <span className="block px-2 text-xs text-red-500">
              {validationMessage(form.formState.errors.endDate.message)}
            </span>
          )}
        </label>
      </div>

      <label className="flex items-center gap-3 rounded-xl bg-gray-50 px-4 py-3 text-sm font-semibold text-gray-600">
        <input
          type="checkbox"
          {...form.register('isActive')}
          className="h-4 w-4 accent-loly-sky"
        />
        {t('active')}
      </label>
      <Controller
        control={form.control}
        name="productIds"
        render={({ field }) => (
          <OfferProductSelector
            selectedProductIds={field.value}
            onChange={field.onChange}
          />
        )}
      />
      {form.formState.errors.productIds?.message && (
        <p className="text-xs text-red-500">
          {validationMessage(form.formState.errors.productIds.message)}
        </p>
      )}

      <div className="flex gap-3 border-t border-gray-100 pt-5">
        <button
          type="button"
          onClick={onClose}
          className="flex-1 rounded-xl border border-gray-100 bg-white py-3 font-bold text-gray-500 hover:bg-gray-50"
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

export function OfferFormDialog({ offerId, onClose }: OfferFormDialogProps) {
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
  const title = offer ? t('editOffer') : t('createOffer');

  return (
    <OfferDialogFrame title={title} onClose={onClose}>
      <OfferForm offer={offer} onClose={onClose} />
    </OfferDialogFrame>
  );
}

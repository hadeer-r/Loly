'use client';

import { useTranslations } from 'next-intl';
import { useDeleteAdminOffer } from '../hooks/useDeleteAdminOffer';
import type { AdminOffer } from '../offers.types';

interface DeleteAdminOfferDialogProps {
  offer: AdminOffer;
  onClose: () => void;
}

export function DeleteAdminOfferDialog({ offer, onClose }: DeleteAdminOfferDialogProps) {
  const t = useTranslations('AdminOffers');
  const mutation = useDeleteAdminOffer();

  const deleteOffer = () => {
    mutation.mutate(offer.id, { onSuccess: onClose });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/40 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !mutation.isPending) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-offer-title"
        className="w-full max-w-md rounded-[2rem] bg-white p-7 shadow-2xl"
      >
        <h2 id="delete-offer-title" className="font-serif text-xl font-bold text-gray-800">
          {t('deactivateTitle')}
        </h2>
        <p className="mt-3 text-sm text-gray-500">{t('deactivateConfirmation', { name: offer.name })}</p>
        <div className="mt-7 flex gap-3">
          <button
            type="button"
            disabled={mutation.isPending}
            onClick={onClose}
            className="flex-1 rounded-xl border border-gray-100 bg-white py-3 font-bold text-gray-500 hover:bg-gray-50 disabled:opacity-60"
          >
            {t('cancel')}
          </button>
          <button
            type="button"
            disabled={mutation.isPending}
            onClick={deleteOffer}
            className="flex-1 rounded-xl bg-red-500 py-3 font-bold text-white transition hover:bg-red-600 disabled:opacity-60"
          >
            {mutation.isPending ? t('deactivating') : t('deactivateOffer')}
          </button>
        </div>
      </section>
    </div>
  );
}

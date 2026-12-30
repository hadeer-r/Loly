'use client';

import { useTranslations } from 'next-intl';

interface DeleteShippingDialogProps {
  title: string;
  description: string;
  isPending: boolean;
  onConfirm: () => void;
  onClose: () => void;
}

export function DeleteShippingDialog({
  title,
  description,
  isPending,
  onConfirm,
  onClose,
}: DeleteShippingDialogProps) {
  const t = useTranslations('AdminShipping');

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-gray-900/40 p-4 backdrop-blur-sm"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !isPending) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="delete-shipping-title"
        className="w-full max-w-md rounded-[2rem] bg-white p-7 shadow-2xl"
      >
        <h2
          id="delete-shipping-title"
          className="font-serif text-xl font-bold text-gray-800"
        >
          {title}
        </h2>
        <p className="mt-3 text-sm text-gray-500">{description}</p>
        <div className="mt-7 flex gap-3">
          <button
            type="button"
            disabled={isPending}
            onClick={onClose}
            className="flex-1 rounded-xl border border-gray-100 bg-white py-3 font-bold text-gray-500 hover:bg-gray-50 disabled:opacity-60"
          >
            {t('cancel')}
          </button>
          <button
            type="button"
            disabled={isPending}
            onClick={onConfirm}
            className="flex-1 rounded-xl bg-red-500 py-3 font-bold text-white transition hover:bg-red-600 disabled:opacity-60"
          >
            {isPending ? t('deleting') : t('delete')}
          </button>
        </div>
      </section>
    </div>
  );
}

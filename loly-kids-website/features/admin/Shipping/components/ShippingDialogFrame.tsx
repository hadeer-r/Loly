'use client';

import { useTranslations } from 'next-intl';
import { X } from 'lucide-react';

interface ShippingDialogFrameProps {
  title: string;
  onClose: () => void;
  children: React.ReactNode;
}

export function ShippingDialogFrame({
  title,
  onClose,
  children,
}: ShippingDialogFrameProps) {
  const t = useTranslations('AdminShipping');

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
        aria-labelledby="admin-shipping-dialog-title"
        className="w-full max-w-2xl overflow-hidden rounded-[2rem] bg-white shadow-2xl"
      >
        <header className="flex items-center justify-between border-b border-gray-100 bg-gray-50 px-7 py-5">
          <h2
            id="admin-shipping-dialog-title"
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

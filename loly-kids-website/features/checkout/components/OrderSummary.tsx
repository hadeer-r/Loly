import { useTranslations } from 'next-intl';
// components/OrderSummary.tsx
import { FaCheckCircle } from 'react-icons/fa';

export default function OrderSummary({
  total,
  shippingFee = null,
  disabled,
  isPending,
}: {
  total: number;
  shippingFee?: number | null;
  disabled: boolean;
  isPending: boolean;
}) {
  const t = useTranslations('Checkout');
  const hasShippingFee = shippingFee !== null && shippingFee !== undefined;

  return (
    <div className="mt-10 pt-6 border-t border-gray-200 space-y-2">
      {hasShippingFee && (
        <div className="flex justify-between items-center text-sm">
          <span className="font-bold text-gray-400 text-xs uppercase tracking-widest font-serif">
            {t('shippingFee')}
          </span>
          <span className="font-bold text-gray-700 font-serif">
            {shippingFee} {t('egp')}
          </span>
        </div>
      )}
      <div className="flex justify-between items-center mb-2">
        <span className="font-bold text-gray-400 text-xs uppercase tracking-widest font-serif">
          {hasShippingFee ? t('total') : t('itemsTotal')}
        </span>
        <span className="text-2xl font-bold text-gray-800 font-serif">
          {total} {t('egp')}
        </span>
      </div>
      <button
        type="submit"
        disabled={disabled || isPending}
        className="w-full bg-gray-900 text-white py-5 rounded-2xl font-bold text-lg shadow-xl hover:bg-loly-sky flex items-center justify-center gap-3 disabled:opacity-40"
      >
        {isPending ? t('placingOrder') : t('placeMyOrder')} <FaCheckCircle />
      </button>
    </div>
  );
}

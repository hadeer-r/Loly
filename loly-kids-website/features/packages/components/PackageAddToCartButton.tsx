'use client';

import { useTranslations } from 'next-intl';
import { FaShoppingCart } from 'react-icons/fa';
import { useAddToCart } from '../../cart/hooks/useAddToCart';

export default function PackageAddToCartButton({ packageId }: { packageId: string }) {
  const t = useTranslations('PackageDetails');
  const addToCart = useAddToCart();

  const handleAdd = () => {
    addToCart.mutate({
      itemType: 2,
      productId: null,
      variantId: null,
      packageOfferId: packageId,
      quantity: 1,
    });
  };

  return (
    <button
      type="button"
      disabled={addToCart.isPending}
      onClick={handleAdd}
      className="flex w-full items-center justify-center gap-3 rounded-[2rem] bg-gray-900 px-8 py-5 text-lg font-bold text-white transition hover:bg-loly-sky disabled:cursor-not-allowed disabled:bg-gray-100 disabled:text-gray-400 sm:w-auto"
    >
      <span>{addToCart.isPending ? t('addingToCart') : t('addPackageToCart')}</span>
      <FaShoppingCart />
    </button>
  );
}

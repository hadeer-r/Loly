'use client';

import { useTranslations } from 'next-intl';
import Image from 'next/image';
import { FaBoxOpen, FaTrashAlt, FaPlus, FaMinus } from 'react-icons/fa';
import type { CartItem, CartItemIssue } from '../cart.types';
import { useRemoveCartItem } from '../hooks/useRemoveCartItem';
import { useUpdateCartItem } from '../hooks/useUpdateCartItem';
import { mediaUrl } from '../../productDetails/utils/media-url';

function formatIssueMessage(issue: string | CartItemIssue): string | null {
  if (typeof issue === 'string') return issue.trim() || null;
  return issue.message?.trim() || issue.detail?.trim() || issue.code?.trim() || null;
}

export default function CartItemRow({ item }: { item: CartItem }) {
  const t = useTranslations('Cart');
  const update = useUpdateCartItem();
  const remove = useRemoveCartItem();
  const busy = update.isPending || remove.isPending;
  const inStock = item.availableStock > 0;
  const setQuantity = (quantity: number) => update.mutate({ id: item.id, quantity });

  const isPackage =
    item.itemType === 'Package' ||
    Number(item.itemType) === 2 ||
    Boolean(item.packageOfferId);
  const packageComponents = item.packageComponents ?? [];
  const mainImageUrl =
    item.imageCardUrl?.trim() ||
    packageComponents.find((c) => c.imageCardUrl?.trim())?.imageCardUrl?.trim() ||
    null;

  const issueMessages = (item.issues ?? [])
    .map(formatIssueMessage)
    .filter((msg): msg is string => Boolean(msg));

  return (
    <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 p-6 bg-gray-50 rounded-[2.5rem] border border-gray-100 transition-all hover:shadow-sm">
      <div className="w-32 h-32 relative rounded-3xl overflow-hidden bg-white shrink-0 shadow-sm">
        {mainImageUrl && (
          <Image
            src={mediaUrl(mainImageUrl)}
            alt={item.name}
            fill
            sizes="128px"
            className="object-cover"
          />
        )}
      </div>

      <div className="flex-1 w-full text-start">
        <div className="flex justify-between items-start mb-2 gap-3">
          <div className="space-y-1">
            {isPackage && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-loly-pink/25 px-3 py-0.5 text-[10px] font-bold text-loly-rose uppercase tracking-wider">
                <FaBoxOpen size={10} />
                {t('packageBadge')}
              </span>
            )}
            <h3 className="font-bold text-gray-800 text-lg md:text-xl font-serif">
              {item.name}
            </h3>
          </div>

          <button
            type="button"
            aria-label={t('removeItem')}
            disabled={busy}
            onClick={() => remove.mutate(item.id)}
            className="text-gray-400 hover:text-red-500 transition-colors p-2 disabled:opacity-40"
          >
            <FaTrashAlt />
          </button>
        </div>

        {!isPackage && (
          <p className="text-gray-500 text-sm mb-4">
            {[item.size, item.color].filter(Boolean).join(' · ')}
          </p>
        )}

        {isPackage && packageComponents.length > 0 && (
          <ul className="my-3 space-y-2">
            {packageComponents.map((comp, idx) => {
              const variantText = [comp.color, comp.size]
                .filter(Boolean)
                .join(' · ');
              const totalQty = comp.quantityPerPackage * item.quantity;

              return (
                <li
                  key={`${comp.productId}-${comp.variantId}-${idx}`}
                  className="flex items-center gap-3 rounded-2xl bg-white border border-gray-100 p-2.5"
                >
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-gray-50">
                    {comp.imageCardUrl && (
                      <Image
                        src={mediaUrl(comp.imageCardUrl)}
                        alt={comp.productName}
                        fill
                        sizes="48px"
                        className="object-cover"
                      />
                    )}
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-bold text-gray-800">
                      {comp.productName}
                    </p>
                    {variantText && (
                      <p className="text-[11px] text-gray-500">{variantText}</p>
                    )}
                  </div>

                  <div className="text-end shrink-0">
                    <span className="inline-block rounded-full bg-gray-100 px-2.5 py-0.5 text-[11px] font-bold text-gray-700">
                      ×{comp.quantityPerPackage}
                    </span>
                    {item.quantity > 1 && (
                      <p className="text-[10px] text-gray-400 mt-0.5">
                        {t('totalComponentQty', { count: totalQty })}
                      </p>
                    )}
                  </div>
                </li>
              );
            })}
          </ul>
        )}

        <span
          className={`text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-widest ${
            inStock ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
          }`}
        >
          {inStock ? t('inStock') : t('outOfStock')}
        </span>

        {item.issues.length > 0 && (
          <div role="alert" className="mt-2 space-y-1">
            {issueMessages.length > 0 ? (
              issueMessages.map((msg, i) => (
                <p key={i} className="text-xs text-red-500 font-medium">
                  {msg}
                </p>
              ))
            ) : (
              <p className="text-xs text-red-500">
                {t('thisItemNeedsYourAttention')}
              </p>
            )}
          </div>
        )}
      </div>

      <div className="flex flex-row sm:flex-col items-center justify-between sm:justify-center gap-6 w-full sm:w-32">
        <div className="text-center">
          <p className="font-bold text-loly-sky text-lg whitespace-nowrap">
            {item.payableTotal} {t('egp')}
          </p>
          {item.originalTotal > item.payableTotal && (
            <p className="text-xs text-gray-400 line-through whitespace-nowrap">
              {item.originalTotal} {t('egp')}
            </p>
          )}
        </div>

        <div className="flex items-center gap-3 bg-white border border-gray-200 rounded-full px-3 py-1">
          <button
            type="button"
            aria-label={t('decreaseQuantity')}
            disabled={busy || item.quantity <= 1}
            onClick={() => setQuantity(item.quantity - 1)}
            className="text-gray-400 hover:text-loly-rose transition-colors disabled:opacity-40"
          >
            <FaMinus size={10} />
          </button>
          <span className="font-bold text-gray-700 min-w-[20px] text-center">
            {item.quantity}
          </span>
          <button
            type="button"
            aria-label={t('increaseQuantity')}
            disabled={busy || item.quantity >= item.availableStock}
            onClick={() => setQuantity(item.quantity + 1)}
            className="text-gray-400 hover:text-loly-sky transition-colors disabled:opacity-40"
          >
            <FaPlus size={10} />
          </button>
        </div>
      </div>
    </div>
  );
}

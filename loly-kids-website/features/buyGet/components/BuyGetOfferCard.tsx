'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Gift } from 'lucide-react';
import { APIURL } from '../../../constant/api';
import { Link } from '../../../i18n/navigation';
import type { BuyGetOffer } from '../buyGet.types';

export default function BuyGetOfferCard({ offer }: { offer: BuyGetOffer }) {
  const t = useTranslations('BuyGet');
  const href = `/buy-get/${encodeURIComponent(offer.id)}`;
  const previewProducts = offer.packageItems.slice(0, 4);

  return (
    <Link
      href={href}
      className="group relative flex h-full flex-col rounded-[2.5rem] border border-gray-100 bg-white p-4 font-serif transition-all hover:shadow-2xl"
    >
      <div className="absolute start-6 top-6 z-10 flex flex-wrap items-center gap-1.5">
        <span className="rounded-full bg-loly-rose px-3 py-1 text-[10px] font-bold uppercase text-white">
          {t('offerBadge', {
            payQuantity: offer.payQuantity,
            freeQuantity: offer.freeQuantity,
          })}
        </span>
        {offer.isFeatured && (
          <span className="rounded-full bg-loly-sky px-3 py-1 text-[10px] font-bold uppercase text-white">
            {t('featured')}
          </span>
        )}
      </div>

      <div className="mb-4 aspect-square overflow-hidden rounded-2xl bg-gray-50 p-2">
        {previewProducts.length === 0 ? (
          <div className="flex h-full w-full items-center justify-center text-gray-300">
            <Gift size={40} />
          </div>
        ) : previewProducts.length === 1 ? (
          <div className="relative h-full w-full overflow-hidden rounded-xl bg-white">
            {previewProducts[0].imageUrl ? (
              <Image
                src={new URL(previewProducts[0].imageUrl, APIURL).toString()}
                alt={previewProducts[0].name}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-gray-300">
                <Gift size={36} />
              </div>
            )}
          </div>
        ) : (
          <div className="grid h-full w-full grid-cols-2 gap-2">
            {previewProducts.map((product) => (
              <div
                key={product.productId}
                className="relative overflow-hidden rounded-xl bg-white"
              >
                {product.imageUrl ? (
                  <Image
                    src={new URL(product.imageUrl, APIURL).toString()}
                    alt={product.name}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 17vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-gray-300">
                    <Gift size={24} />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col px-2 text-start">
        <h3 className="text-lg font-bold text-gray-800">{offer.name}</h3>
        {offer.description?.trim() && (
          <p className="mt-1 line-clamp-2 font-sans text-sm text-gray-500">
            {offer.description}
          </p>
        )}

        <div className="mt-4 space-y-1">
          <p className="text-base font-bold text-loly-sky">
            {t('offerRule', {
              payQuantity: offer.payQuantity,
              freeQuantity: offer.freeQuantity,
            })}
          </p>
          <p className="font-sans text-xs text-gray-500">
            {t('offerRuleDescription', {
              payQuantity: offer.payQuantity,
              freeQuantity: offer.freeQuantity,
            })}
          </p>
          <p className="font-sans text-xs text-gray-400">
            {t('productsCount', { count: offer.packageItems.length })}
          </p>
        </div>

        <span className="mt-auto block pt-6">
          <span className="block rounded-xl border border-gray-100 py-2.5 text-center text-xs font-bold uppercase tracking-widest text-gray-400 transition group-hover:bg-gray-50 group-hover:text-gray-700">
            {t('showDetails')}
          </span>
        </span>
      </div>
    </Link>
  );
}

'use client';

import Image from 'next/image';
import { useTranslations } from 'next-intl';
import { Package as PackageIcon } from 'lucide-react';
import { APIURL } from '../../../constant/api';
import { Link } from '../../../i18n/navigation';
import type { Package } from '../packages.types';

export default function PackageCard({ pkg }: { pkg: Package }) {
  const t = useTranslations('Packages');
  const href = `/packages/${encodeURIComponent(pkg.id)}`;
  const previewItems = pkg.packageItems.slice(0, 4);
  const totalUnits = pkg.packageItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <Link
      href={href}
      className="group relative flex h-full flex-col rounded-[2.5rem] border border-gray-100 bg-white p-4 font-serif transition-all hover:shadow-2xl"
    >
      <div className="absolute start-6 top-6 z-10 flex flex-wrap items-center gap-1.5">
        <span className="rounded-full bg-loly-rose px-3 py-1 text-[10px] font-bold uppercase text-white">
          {t('packageBadge')}
        </span>
        {pkg.isFeatured && (
          <span className="rounded-full bg-loly-sky px-3 py-1 text-[10px] font-bold uppercase text-white">
            {t('featured')}
          </span>
        )}
      </div>

      <div className="mb-4 aspect-square overflow-hidden rounded-2xl bg-gray-50 p-2">
        {previewItems.length === 0 ? (
          <div className="flex h-full w-full items-center justify-center text-gray-300">
            <PackageIcon size={40} />
          </div>
        ) : previewItems.length === 1 ? (
          <div className="relative h-full w-full overflow-hidden rounded-xl bg-white">
            {previewItems[0].primaryImageCardUrl ? (
              <Image
                src={new URL(previewItems[0].primaryImageCardUrl, APIURL).toString()}
                alt={previewItems[0].productName}
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-gray-300">
                <PackageIcon size={36} />
              </div>
            )}
          </div>
        ) : (
          <div className="grid h-full w-full grid-cols-2 gap-2">
            {previewItems.map((item) => (
              <div
                key={`${item.productId}::${item.variantId ?? 'null'}`}
                className="relative overflow-hidden rounded-xl bg-white"
              >
                {item.primaryImageCardUrl ? (
                  <Image
                    src={new URL(item.primaryImageCardUrl, APIURL).toString()}
                    alt={item.productName}
                    fill
                    sizes="(max-width: 640px) 50vw, (max-width: 1024px) 25vw, 17vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <div className="flex h-full w-full items-center justify-center text-gray-300">
                    <PackageIcon size={24} />
                  </div>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col px-2 text-start">
        <h3 className="text-lg font-bold text-gray-800">{pkg.name}</h3>
        {pkg.description?.trim() && (
          <p className="mt-1 line-clamp-2 text-sm font-sans text-gray-500">
            {pkg.description}
          </p>
        )}

        <div className="mt-4 flex items-end justify-between gap-2">
          <div className="flex flex-col">
            <span className="text-xl font-bold text-loly-sky">
              {pkg.packagePrice} {t('egp')}
            </span>
            <span className="text-xs font-sans text-gray-400">
              {t('itemsCount', { count: totalUnits })}
            </span>
          </div>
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

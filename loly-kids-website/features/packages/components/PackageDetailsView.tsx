import { getTranslations } from 'next-intl/server';
import { ArrowLeft } from 'lucide-react';
import { Link } from '../../../i18n/navigation';
import type { Package } from '../packages.types';
import PackageAddToCartButton from './PackageAddToCartButton';
import PackageItemCard from './PackageItemCard';

export default async function PackageDetailsView({
  pkg,
  locale,
}: {
  pkg: Package;
  locale: string;
}) {
  const t = await getTranslations('PackageDetails');

  return (
    <main
      className="mx-auto w-full px-4 py-10 text-start md:w-[90%] md:px-6 md:py-16"
      dir={locale === 'ar' ? 'rtl' : 'ltr'}
    >
      <Link
        href="/packages"
        className="mb-6 inline-flex items-center gap-2 text-sm font-bold text-gray-400 transition hover:text-loly-sky"
      >
        <ArrowLeft size={16} className="rtl:rotate-180" />
        <span>{t('backToPackages')}</span>
      </Link>

      <section className="mb-12 rounded-[2.5rem] border border-gray-100 bg-white p-6 shadow-sm md:p-10">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
          <div className="space-y-4">
            <span className="inline-block rounded-full bg-loly-rose px-3 py-1 text-[10px] font-bold uppercase text-white">
              {t('packageBadge')}
            </span>
            <h1 className="font-serif text-3xl font-bold italic text-gray-800 md:text-5xl">
              {pkg.name}
            </h1>
            {pkg.description?.trim() && (
              <p className="max-w-2xl border-s-4 border-loly-pink/20 ps-4 leading-relaxed text-gray-500">
                {pkg.description}
              </p>
            )}
            <p className="text-3xl font-bold text-loly-sky">
              {pkg.packagePrice} {t('egp')}
            </p>
          </div>

          <div className="shrink-0">
            <PackageAddToCartButton packageId={pkg.id} />
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="font-serif text-2xl font-bold text-gray-800">
          {t('includedItems')}
        </h2>

        {pkg.packageItems.length === 0 ? (
          <p className="py-10 text-center text-gray-500">{t('noItems')}</p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {pkg.packageItems.map((item) => (
              <PackageItemCard
                key={`${item.productId}::${item.variantId ?? 'null'}`}
                item={item}
              />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

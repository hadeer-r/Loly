import { getTranslations } from 'next-intl/server';
import { ArrowLeft } from 'lucide-react';
import { Link } from '../../../i18n/navigation';
import type { BuyGetOffer } from '../buyGet.types';
import BuyGetProductCard from './BuyGetProductCard';

export default async function BuyGetOfferDetailsView({
  offer,
  locale,
}: {
  offer: BuyGetOffer;
  locale: string;
}) {
  const t = await getTranslations('BuyGetDetails');

  return (
    <main
      className="mx-auto w-full px-4 py-10 text-start md:w-[90%] md:px-6 md:py-16"
      dir={locale === 'ar' ? 'rtl' : 'ltr'}
    >
      <Link
        href="/buy-get"
        className="mb-6 inline-flex items-center gap-2 text-sm font-bold text-gray-400 transition hover:text-loly-sky"
      >
        <ArrowLeft size={16} className="rtl:rotate-180" />
        <span>{t('backToOffers')}</span>
      </Link>

      <section className="mb-12 rounded-[2.5rem] border border-gray-100 bg-white p-6 shadow-sm md:p-10">
        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-block rounded-full bg-loly-rose px-3 py-1 text-[10px] font-bold uppercase text-white">
              {t('offerBadge', {
                payQuantity: offer.payQuantity,
                freeQuantity: offer.freeQuantity,
              })}
            </span>
            {offer.isFeatured && (
              <span className="inline-block rounded-full bg-loly-sky px-3 py-1 text-[10px] font-bold uppercase text-white">
                {t('featured')}
              </span>
            )}
          </div>

          <h1 className="font-serif text-3xl font-bold italic text-gray-800 md:text-5xl">
            {offer.name}
          </h1>

          {offer.description?.trim() && (
            <p className="max-w-2xl border-s-4 border-loly-pink/20 ps-4 leading-relaxed text-gray-500">
              {offer.description}
            </p>
          )}

          <div className="rounded-2xl bg-loly-sky/5 px-5 py-4 text-start">
            <p className="font-serif text-xl font-bold text-loly-sky">
              {t('offerRule', {
                payQuantity: offer.payQuantity,
                freeQuantity: offer.freeQuantity,
              })}
            </p>
            <p className="mt-1 text-sm text-gray-600">
              {t('offerRuleDescription', {
                payQuantity: offer.payQuantity,
                freeQuantity: offer.freeQuantity,
              })}
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <h2 className="font-serif text-2xl font-bold text-gray-800">
          {t('eligibleProducts')}
        </h2>

        {offer.packageItems.length === 0 ? (
          <p className="py-10 text-center text-gray-500">{t('noProducts')}</p>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {offer.packageItems.map((product) => (
              <BuyGetProductCard key={product.productId} product={product} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

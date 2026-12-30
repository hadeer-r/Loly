import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { FaArrowRight, FaGift, FaBoxOpen } from 'react-icons/fa';
import { Link } from '../../../../../i18n/navigation';
import type { Locale } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const isAr = (locale as Locale) === 'ar';
  return {
    title: isAr ? 'عروضنا المميزة' : 'Our Offers',
    description: isAr
      ? 'اكتشفي باقات لولي كيدز المميزة وعروض اشتري واحصلي على بأسعار أوفر.'
      : 'Discover Loly Kids curated product packages and Buy X Get Y offers.',
  };
}

export default async function OffersLandingPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const t = await getTranslations('OffersPage');
  const isRtl = locale === 'ar';

  const offerCards = [
    {
      key: 'packages',
      href: '/offers/packages',
      title: t('packagesTitle'),
      description: t('packagesDescription'),
      cta: t('explorePackages'),
      image: '/preparing-baby-essentials.jpg',
      badge: t('packagesBadge'),
      accentClass: 'from-loly-pink/25 via-white to-white border-loly-pink/30 hover:border-loly-rose/60',
      badgeClass: 'bg-loly-rose text-white',
      ctaClass: 'bg-loly-rose text-white group-hover:bg-gray-900',
      Icon: FaBoxOpen,
    },
    {
      key: 'buy-x-get-y',
      href: '/offers/buy-x-get-y',
      title: t('buyGetTitle'),
      description: t('buyGetDescription'),
      cta: t('exploreBuyGet'),
      image: '/cute-little-girl-shopping.jpg',
      badge: t('buyGetBadge'),
      accentClass: 'from-loly-blue/25 via-white to-white border-loly-sky/30 hover:border-loly-sky',
      badgeClass: 'bg-loly-sky text-white',
      ctaClass: 'bg-loly-sky text-white group-hover:bg-gray-900',
      Icon: FaGift,
    },
  ] as const;

  return (
    <main
      dir={isRtl ? 'rtl' : 'ltr'}
      className="min-h-[75vh] bg-gradient-to-b from-loly-pink/10 via-white to-white py-12 md:py-20 px-4 md:px-6 text-start"
    >
      <div className="max-w-6xl mx-auto space-y-12">
        <header className="text-center max-w-2xl mx-auto space-y-4">
          <span className="inline-block rounded-full bg-white px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-loly-rose shadow-sm border border-loly-pink/20">
            {t('eyebrow')}
          </span>
          <h1 className="text-3xl md:text-5xl font-bold text-gray-800 font-serif">
            {t('heading')}
          </h1>
          <p className="text-sm md:text-base text-gray-500 leading-relaxed">
            {t('subtitle')}
          </p>
        </header>

        <section
          aria-label={t('heading')}
          className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8"
        >
          {offerCards.map((card) => {
            const Icon = card.Icon;
            return (
              <Link
                key={card.key}
                href={card.href}
                className={`group flex flex-col overflow-hidden rounded-[2.5rem] border bg-gradient-to-b ${card.accentClass} shadow-sm hover:shadow-xl transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-loly-sky focus-visible:ring-offset-2`}
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-gray-100">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    priority
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span
                    className={`absolute top-4 start-4 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold shadow-md ${card.badgeClass}`}
                  >
                    <Icon size={13} />
                    {card.badge}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 md:p-8 space-y-6">
                  <div className="space-y-3">
                    <h2 className="text-2xl md:text-3xl font-bold text-gray-800 font-serif group-hover:text-loly-rose transition-colors">
                      {card.title}
                    </h2>
                    <p className="text-sm md:text-base text-gray-600 leading-relaxed">
                      {card.description}
                    </p>
                  </div>

                  <div className="flex items-center">
                    <span
                      className={`inline-flex items-center gap-2.5 rounded-full px-6 py-3 text-sm font-bold shadow-sm transition-colors ${card.ctaClass}`}
                    >
                      {card.cta}
                      <FaArrowRight
                        size={13}
                        className={`transition-transform duration-200 ${
                          isRtl
                            ? 'rotate-180 group-hover:-translate-x-1'
                            : 'group-hover:translate-x-1'
                        }`}
                      />
                    </span>
                  </div>
                </div>
              </Link>
            );
          })}
        </section>
      </div>
    </main>
  );
}

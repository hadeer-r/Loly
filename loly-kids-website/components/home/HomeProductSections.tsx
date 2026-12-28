'use client';

import { useCallback, useEffect, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import useEmblaCarousel from 'embla-carousel-react';
import { PackageOpen } from 'lucide-react';
import { FaArrowRight, FaChevronLeft, FaChevronRight } from 'react-icons/fa';
import type { ProductsResponse } from '../../features/products/products.types';
import ProductCard from '../../features/products/components/ProductCard';
import { Badge } from '../ui/Badge';
import { ButtonLink } from '../ui/Button';
import { EmptyState, ErrorState } from '../ui/FeedbackStates';

const carouselButtonClasses =
  'inline-flex h-11 w-11 items-center justify-center rounded-xl border border-border-default bg-surface-card text-ink-primary ' +
  'shadow-2xs transition-colors hover:border-brand-primary/40 hover:bg-brand-primary-soft hover:text-brand-primary ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary ' +
  'disabled:pointer-events-none disabled:opacity-35';

export function NewArrivalsSection({
  products,
  error,
}: {
  products: ProductsResponse | null;
  error: boolean;
}) {
  const t = useTranslations('HomePage');
  const paginationT = useTranslations('Products');
  const locale = useLocale();
  const isRtl = locale === 'ar';
  const [emblaRef, emblaApi] = useEmblaCarousel({
    direction: isRtl ? 'rtl' : 'ltr',
    align: 'start',
    slidesToScroll: 1,
    containScroll: 'trimSnaps',
  });
  const [canScrollPrevious, setCanScrollPrevious] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const updateNavigation = useCallback(() => {
    if (!emblaApi) {
      setCanScrollPrevious(false);
      setCanScrollNext(false);
      return;
    }

    setCanScrollPrevious(emblaApi.canScrollPrev());
    setCanScrollNext(emblaApi.canScrollNext());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) {
      return;
    }

    const frameId = window.requestAnimationFrame(updateNavigation);
    emblaApi.on('select', updateNavigation);
    emblaApi.on('reInit', updateNavigation);

    return () => {
      window.cancelAnimationFrame(frameId);
      emblaApi.off('select', updateNavigation);
      emblaApi.off('reInit', updateNavigation);
    };
  }, [emblaApi, updateNavigation]);

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 md:py-20 text-start">
      <div className="mb-8 flex flex-row items-end justify-between gap-4 md:mb-10">
        <div className="space-y-2">
          <Badge variant="secondary" size="sm">
            {t('freshCollection')}
          </Badge>
          <h2 className="font-display text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl md:text-4xl">
            {t('newArrivals')}
          </h2>
        </div>

        {!error && products?.items.length ? (
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              aria-label={paginationT('previous')}
              onClick={() => emblaApi?.scrollPrev()}
              disabled={!canScrollPrevious}
              className={carouselButtonClasses}
            >
              <FaChevronLeft
                aria-hidden="true"
                className={isRtl ? 'rotate-180' : ''}
                size={14}
              />
            </button>
            <button
              type="button"
              aria-label={paginationT('next')}
              onClick={() => emblaApi?.scrollNext()}
              disabled={!canScrollNext}
              className={carouselButtonClasses}
            >
              <FaChevronRight
                aria-hidden="true"
                className={isRtl ? 'rotate-180' : ''}
                size={14}
              />
            </button>
          </div>
        ) : null}
      </div>

      {error ? (
        <ErrorState message={t('productsLoadError')} />
      ) : products?.items.length ? (
        <div
          ref={emblaRef}
          dir={isRtl ? 'rtl' : 'ltr'}
          className="overflow-hidden py-1"
        >
          <div className="-ms-4 flex touch-pan-y md:-ms-6">
            {products.items.map((product) => (
              <div
                key={product.id}
                className="min-w-0 shrink-0 basis-full ps-4 sm:basis-1/2 lg:basis-1/3 xl:basis-1/4 md:ps-6"
              >
                <ProductCard product={product} />
              </div>
            ))}
          </div>
        </div>
      ) : (
        <EmptyState
          icon={<PackageOpen className="h-6 w-6" aria-hidden="true" />}
          title={t('noProducts')}
        />
      )}
    </section>
  );
}

export function GamesSection({
  products,
  error,
}: {
  products: ProductsResponse | null;
  error: boolean;
}) {
  const t = useTranslations('HomePage');

  return (
    <section className="border-t border-border-subtle/70 bg-surface-page/50 py-14 md:py-20 text-start">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end md:mb-10">
          <div className="space-y-2">
            <Badge variant="primary" size="sm">
              {t('toysCollection')}
            </Badge>
            <h2 className="font-display text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl md:text-4xl">
              {t('games')}
            </h2>
          </div>

          <ButtonLink
            href="/products"
            variant="outline"
            size="md"
            className="group"
            endIcon={
              <FaArrowRight
                size={12}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
              />
            }
          >
            {t('discoverAll')}
          </ButtonLink>
        </div>

        {error ? (
          <ErrorState message={t('productsLoadError')} />
        ) : products?.items.length ? (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {products.items.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<PackageOpen className="h-6 w-6" aria-hidden="true" />}
            title={t('noProducts')}
          />
        )}
      </div>
    </section>
  );
}


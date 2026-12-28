'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import {
  FaArrowRight,
  FaMinus,
  FaPlus,
  FaQuoteLeft,
  FaStar,
} from 'react-icons/fa';
import type { ProductsResponse } from '../features/products/products.types';
import { GamesSection, NewArrivalsSection } from './home/HomeProductSections';
import { Badge } from './ui/Badge';
import { ButtonLink } from './ui/Button';
import { Card } from './ui/Card';

export const HomePage = ({
  arrivals,
  arrivalsError,
  games,
  gamesError,
}: {
  arrivals: ProductsResponse | null;
  arrivalsError: boolean;
  games: ProductsResponse | null;
  gamesError: boolean;
}) => {
  const t = useTranslations('HomePage');
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const testimonials = [
    {
      id: 1,
      quote: t('testimonial1Quote'),
      author: t('testimonial1Author'),
    },
    {
      id: 2,
      quote: t('testimonial2Quote'),
      author: t('testimonial2Author'),
    },
    {
      id: 3,
      quote: t('testimonial3Quote'),
      author: t('testimonial3Author'),
    },
  ];

  const faqs = [
    { q: t('trackOrderQuestion'), a: t('trackOrderAnswer') },
    { q: t('returnPolicyQuestion'), a: t('returnPolicyAnswer') },
    { q: t('deliveryQuestion'), a: t('deliveryAnswer') },
  ];

  return (
    <div className="flex min-h-screen flex-col overflow-x-hidden bg-surface-card">
      <main className="flex-1">
        {/* 1. Hero Section */}
        <section className="relative overflow-hidden border-b border-border-subtle bg-surface-page px-4 py-12 sm:px-6 md:py-20 lg:py-24">
          {/* Subtle ambient accents */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 start-0 h-72 w-72 rounded-full bg-brand-primary-soft/80 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-24 end-0 h-72 w-72 rounded-full bg-brand-secondary-soft/80 blur-3xl"
          />

          <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Hero Copy */}
            <div className="order-2 text-start lg:order-1 lg:col-span-6">
              <Badge
                variant="primary"
                size="md"
                icon={<FaStar className="h-3 w-3" aria-hidden="true" />}
                className="mb-5"
              >
                {t('yourTrustedKidsFashionStore')}
              </Badge>

              <h1 className="font-display text-3xl font-bold tracking-tight text-ink-primary sm:text-4xl lg:text-5xl xl:text-[3.25rem] leading-[1.2] rtl:leading-[1.35]">
                {t('theUltimate')}{' '}
                <span className="text-brand-primary">{t('kidsFashion')}</span>{' '}
                {t('destination')}
              </h1>

              <p className="mt-4 mb-8 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
                {t('heroDescription')}
              </p>

              <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center">
                <ButtonLink
                  href="/products"
                  variant="primary"
                  size="lg"
                  className="group w-full sm:w-auto"
                  endIcon={
                    <FaArrowRight
                      size={13}
                      aria-hidden="true"
                      className="transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
                    />
                  }
                >
                  {t('shopNow')}
                </ButtonLink>
              </div>
            </div>

            {/* Hero Visual */}
            <div className="order-1 lg:order-2 lg:col-span-6">
              <div className="relative mx-auto w-full max-w-md lg:max-w-lg">
                <div className="relative aspect-[4/3] sm:aspect-[5/4] overflow-hidden rounded-3xl border-4 border-surface-card bg-surface-muted shadow-card-hover ring-1 ring-border-subtle">
                  <Image
                    src="/kids-holding-donation-box.jpg"
                    alt={t('hero')}
                    priority
                    width={640}
                    height={520}
                    className="h-full w-full object-cover"
                  />
                </div>

                {/* Anchored Floating Trust Badge */}
                <div className="absolute -bottom-3 start-4 z-10 inline-flex items-center gap-2 rounded-2xl border border-border-subtle bg-surface-card/95 px-4 py-2.5 shadow-card backdrop-blur-xs sm:bottom-4 sm:start-4">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-brand-secondary-soft text-brand-secondary">
                    <FaStar size={11} aria-hidden="true" />
                  </span>
                  <span className="text-xs font-semibold text-ink-primary">
                    {t('allKidsLove')}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 2. API-Driven Product Sections */}
        <NewArrivalsSection products={arrivals} error={arrivalsError} />
        <GamesSection products={games} error={gamesError} />

        {/* 3. Customer Feedbacks */}
        <section className="border-t border-border-subtle/70 bg-surface-card px-4 py-14 sm:px-6 md:py-20">
          <div className="mx-auto max-w-7xl text-start">
            <div className="mb-8 space-y-2 md:mb-12">
              <Badge variant="sage" size="sm">
                {t('trustedByFamilies')}
              </Badge>
              <h2 className="font-display text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl md:text-4xl">
                {t('momsLoveUs')}
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
              {testimonials.map((item) => (
                <Card
                  key={item.id}
                  variant="warm"
                  padding="lg"
                  className="relative flex flex-col justify-between"
                >
                  <div>
                    <div className="mb-4 flex items-center justify-between">
                      <div
                        aria-hidden="true"
                        className="flex items-center gap-1 text-amber-400 text-xs"
                      >
                        <FaStar />
                        <FaStar />
                        <FaStar />
                        <FaStar />
                        <FaStar />
                      </div>
                      <FaQuoteLeft
                        aria-hidden="true"
                        className="text-xl text-loly-pink/40 rtl:-scale-x-100"
                      />
                    </div>

                    <p className="mb-6 text-sm leading-relaxed text-ink-secondary">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <div className="flex items-center gap-3 border-t border-border-subtle/70 pt-4">
                    <div
                      aria-hidden="true"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand-primary-soft text-sm font-bold text-brand-primary"
                    >
                      {item.author.trim().charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-ink-primary">
                        {item.author}
                      </p>
                      <p className="text-xs text-ink-muted">
                        {t('happyMother')}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Q&A Section */}
        <section className="border-t border-border-subtle/70 bg-surface-page/60 px-4 py-14 sm:px-6 md:py-20">
          <div className="mx-auto max-w-3xl">
            <h2 className="mb-8 text-center font-display text-2xl font-bold tracking-tight text-ink-primary sm:text-3xl md:mb-10">
              {t('frequentlyAskedQuestions')}
            </h2>

            <div className="space-y-3 text-start">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                const triggerId = `home-faq-trigger-${idx}`;
                const panelId = `home-faq-panel-${idx}`;

                return (
                  <div
                    key={idx}
                    className="overflow-hidden rounded-2xl border border-border-subtle bg-surface-card shadow-2xs transition-colors"
                  >
                    <button
                      id={triggerId}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-start transition-colors hover:bg-surface-muted/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-primary sm:px-6"
                    >
                      <span className="text-sm font-semibold text-ink-primary sm:text-base">
                        {faq.q}
                      </span>
                      <span
                        aria-hidden="true"
                        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition-colors ${
                          isOpen
                            ? 'bg-brand-primary-soft text-brand-primary'
                            : 'bg-surface-muted text-ink-muted'
                        }`}
                      >
                        {isOpen ? <FaMinus size={11} /> : <FaPlus size={11} />}
                      </span>
                    </button>

                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={triggerId}
                        className="border-t border-border-subtle/60 px-5 py-4 text-sm leading-relaxed text-ink-secondary sm:px-6"
                      >
                        {faq.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};


import { getTranslations } from 'next-intl/server';
import { FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa';
import {
  IoCallOutline,
  IoLocationOutline,
  IoMailOutline,
} from 'react-icons/io5';
import LolyLogo from './LolyLogo';

const footerLinkClasses =
  'inline-flex items-center py-1 text-sm text-ink-secondary transition-colors hover:text-brand-primary ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary rounded-md';

const socialButtonClasses =
  'inline-flex h-10 w-10 items-center justify-center rounded-xl border border-border-default bg-surface-card text-ink-secondary ' +
  'shadow-2xs transition-colors hover:border-brand-primary/40 hover:bg-brand-primary-soft hover:text-brand-primary ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary';

const Footer = async () => {
  const t = await getTranslations('Footer');

  return (
    <footer className="border-t border-border-subtle bg-surface-muted font-sans text-start">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-4 py-12 sm:grid-cols-2 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:py-16">
        {/* 1. Brand & Social Media */}
        <div className="space-y-4 lg:col-span-4">
          <LolyLogo size="sm" showWordmark />

          <p className="max-w-sm text-sm leading-relaxed text-ink-secondary">
            {t('description')}
          </p>

          <div className="flex items-center gap-2.5 pt-1">
            <a
              href="#"
              aria-label={t('facebook')}
              className={socialButtonClasses}
            >
              <FaFacebookF size={15} aria-hidden="true" />
            </a>
            <a
              href="#"
              aria-label={t('instagram')}
              className={socialButtonClasses}
            >
              <FaInstagram size={16} aria-hidden="true" />
            </a>
            <a
              href="#"
              aria-label={t('twitter')}
              className={socialButtonClasses}
            >
              <FaTwitter size={15} aria-hidden="true" />
            </a>
          </div>
        </div>

        {/* 2. Shopping Column */}
        <div className="lg:col-span-2">
          <h4 className="mb-4 font-display text-sm font-bold tracking-wide text-ink-primary">
            {t('shopping')}
          </h4>
          <ul className="space-y-1.5">
            <li>
              <a href="#" className={footerLinkClasses}>
                {t('clothesCollection')}
              </a>
            </li>
            <li>
              <a href="#" className={footerLinkClasses}>
                {t('newArrivals')}
              </a>
            </li>
            <li>
              <a href="#" className={footerLinkClasses}>
                {t('bestSellers')}
              </a>
            </li>
          </ul>
        </div>

        {/* 3. Customer Care Column */}
        <div className="lg:col-span-3">
          <h4 className="mb-4 font-display text-sm font-bold tracking-wide text-ink-primary">
            {t('customerCare')}
          </h4>
          <ul className="space-y-1.5">
            <li>
              <a href="#" className={footerLinkClasses}>
                {t('trackOrder')}
              </a>
            </li>
            <li>
              <a href="#" className={footerLinkClasses}>
                {t('shippingPolicy')}
              </a>
            </li>
            <li>
              <a href="#" className={footerLinkClasses}>
                {t('returnsExchange')}
              </a>
            </li>
          </ul>
        </div>

        {/* 4. Contact Info Column */}
        <div className="lg:col-span-3">
          <h4 className="mb-4 font-display text-sm font-bold tracking-wide text-ink-primary">
            {t('contactUs')}
          </h4>
          <ul className="space-y-2.5 text-sm text-ink-secondary">
            <li>
              <a href="#" className={`${footerLinkClasses} gap-2.5`}>
                <IoLocationOutline
                  size={17}
                  aria-hidden="true"
                  className="shrink-0 text-brand-primary"
                />
                <span>{t('storeAddress')}</span>
              </a>
            </li>
            <li>
              <a href="#" className={`${footerLinkClasses} gap-2.5`}>
                <IoCallOutline
                  size={17}
                  aria-hidden="true"
                  className="shrink-0 text-brand-primary"
                />
                <span dir="ltr">123 456 10 +20</span>
              </a>
            </li>
            <li>
              <a href="#" className={`${footerLinkClasses} gap-2.5`}>
                <IoMailOutline
                  size={17}
                  aria-hidden="true"
                  className="shrink-0 text-brand-primary"
                />
                <span dir="ltr">hello@lolykids.com</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-border-subtle bg-surface-page/80 px-4 py-4 sm:px-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 sm:flex-row">
          <p className="text-center text-xs text-ink-muted sm:text-start">
            {t('copyright')}
          </p>
          <div className="flex items-center gap-6 text-xs font-medium text-ink-secondary">
            <a
              href="#"
              className="rounded-sm transition-colors hover:text-brand-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
            >
              {t('privacyPolicy')}
            </a>
            <a
              href="#"
              className="rounded-sm transition-colors hover:text-brand-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
            >
              {t('termsOfService')}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;


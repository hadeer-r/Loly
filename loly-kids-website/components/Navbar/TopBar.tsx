import { useTranslations } from 'next-intl';
import LanguageSwitcher from '../LanguageSwitcher';

export default function TopBar() {
  const t = useTranslations('Navbar');

  return (
    <div className="border-b border-loly-pink/25 bg-brand-primary-soft/85 text-ink-secondary">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-1.5 text-xs sm:px-6">
        <div className="flex items-center gap-2 font-medium text-ink-primary">
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-brand-primary"
          />
          <span>{t('storeName')}</span>
        </div>

        <div className="flex items-center gap-3 sm:gap-4">
          <span className="cursor-pointer font-medium text-ink-secondary transition-colors hover:text-brand-primary">
            {t('trackOrder')}
          </span>
          <span aria-hidden="true" className="h-3.5 w-px bg-border-default" />
          <LanguageSwitcher />
        </div>
      </div>
    </div>
  );
}


'use client';

import { useLocale, useTranslations } from 'next-intl';
import { usePathname, useRouter } from '../i18n/navigation';
import { useTransition } from 'react';
import { Globe } from 'lucide-react';

export default function LanguageSwitcher() {
  const locale = useLocale();
  const t = useTranslations('Navbar');
  const pathname = usePathname();
  const router = useRouter();
  const [isPending, startTransition] = useTransition();

  const toggleLanguage = () => {
    startTransition(() => {
      router.replace(pathname, { locale: locale === 'en' ? 'ar' : 'en' });
    });
  };

  return (
    <button
      type="button"
      disabled={isPending}
      onClick={toggleLanguage}
      className="inline-flex min-h-7 items-center gap-1.5 rounded-full border border-border-default bg-surface-card px-2.5 py-1 text-xs font-semibold text-ink-primary transition-colors hover:border-brand-primary/40 hover:text-brand-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary disabled:opacity-50"
      aria-label={
        locale === 'en'
          ? t('switchLanguageToArabic')
          : t('switchLanguageToEnglish')
      }
    >
      <Globe className="h-3.5 w-3.5 text-brand-primary" aria-hidden="true" />
      <span>{locale === 'en' ? 'العربية' : 'English'}</span>
    </button>
  );
}


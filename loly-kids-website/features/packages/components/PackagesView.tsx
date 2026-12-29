'use client';

import { useLocale, useTranslations } from 'next-intl';
import Pagination from '../../products/components/Pagination';
import { usePackagePagination } from '../hooks/usePackagePagination';
import { usePackages } from '../hooks/usePackages';
import type { PackagesViewProps } from '../packages.types';
import PackageGrid from './PackageGrid';

export default function PackagesView({ packages: initialPackages, hasError = false }: PackagesViewProps) {
  const locale = useLocale();
  const t = useTranslations('Packages');
  const { page, setPage } = usePackagePagination();
  const pageSize = initialPackages.pageSize || 20;

  const isInitialPage = page === initialPackages.page;
  

  const data = initialPackages
  const totalPages = Math.max(1, Math.ceil(data.totalCount / (data.pageSize || pageSize)));
  const showError = hasError 

  return (
    <main
      className="mx-auto w-full max-w-7xl px-4 py-10 text-start md:px-6"
      dir={locale === 'ar' ? 'rtl' : 'ltr'}
    >
      <header className="mb-10 space-y-2">
        <h1 className="font-serif text-3xl font-bold text-gray-800 md:text-4xl">
          {t('pageTitle')}
        </h1>
        <p className="text-sm text-gray-500 md:text-base">{t('pageSubtitle')}</p>
      </header>

      {showError ? (
        <div className="rounded-[2rem] border border-red-100 bg-red-50/50 p-10 text-center">
          <p className="font-semibold text-red-500">{t('loadError')}</p>
          
        </div>
      ) :  (
        <>
          <PackageGrid packages={data.items} />
          <Pagination page={data.page} totalPages={totalPages} onChange={setPage} />
        </>
      )}
    </main>
  );
}

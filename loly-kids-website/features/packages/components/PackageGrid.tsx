'use client';

import { useTranslations } from 'next-intl';
import type { Package } from '../packages.types';
import PackageCard from './PackageCard';

export default function PackageGrid({ packages }: { packages: Package[] }) {
  const t = useTranslations('Packages');

  if (!packages.length) {
    return <p className="py-16 text-center text-gray-500">{t('emptyResults')}</p>;
  }

  return (
    <div className="grid grid-cols-1 gap-6 text-start sm:grid-cols-2 md:gap-8 lg:grid-cols-3">
      {packages.map((pkg) => (
        <PackageCard key={pkg.id} pkg={pkg} />
      ))}
    </div>
  );
}

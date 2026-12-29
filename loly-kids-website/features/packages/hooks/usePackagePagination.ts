'use client';

import { useSearchParams } from 'next/navigation';
import { usePathname, useRouter } from '../../../i18n/navigation';

export function usePackagePagination() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();

  const rawPage = Number(params.get('page'));
  const page = Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1;

  const setPage = (nextPage: number) => {
    const next = new URLSearchParams(params);
    if (nextPage <= 1) {
      next.delete('page');
    } else {
      next.set('page', String(nextPage));
    }
    const queryString = next.toString();
    router.push(queryString ? `${pathname}?${queryString}` : pathname, { scroll: false });
  };

  return { page, setPage };
}

import serverApi from '../../../../../axios/apiServer';
import { getPackagesApi } from '../../../../../features/packages/api/getPackages';
import PackagesView from '../../../../../features/packages/components/PackagesView';
import {
  DEFAULT_PACKAGES_PAGE_SIZE,
  type PackagesResponse,
} from '../../../../../features/packages/packages.types';
import { createPageMetadata, type Locale } from '@/lib/seo';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return createPageMetadata(locale as Locale, 'packages', '/packages');
}

export default async function PackagesPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | undefined>>;
}) {
  const resolvedSearchParams = await searchParams;
  const rawPage = Number(resolvedSearchParams.page);
  const page = Number.isInteger(rawPage) && rawPage > 0 ? rawPage : 1;

  let packages: PackagesResponse = {
    items: [],
    page,
    pageSize: DEFAULT_PACKAGES_PAGE_SIZE,
    totalCount: 0,
  };
  let hasError = false;

  try {
    packages = await getPackagesApi(
      { page, pageSize: DEFAULT_PACKAGES_PAGE_SIZE },
      { client: serverApi },
    );
  } catch {
    hasError = true;
  }

  return <PackagesView packages={packages} hasError={hasError} />;
}

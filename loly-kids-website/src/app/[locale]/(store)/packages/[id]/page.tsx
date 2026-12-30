import { cache } from 'react';
import { notFound } from 'next/navigation';
import serverApi from '../../../../../../axios/apiServer';
import { getPackageByIdApi } from '../../../../../../features/packages/api/getPackages';
import PackageDetailsView from '../../../../../../features/packages/components/PackageDetailsView';
import { APIURL } from '../../../../../../constant/api';
import { toError } from '../../../../../../lib/errors';
import { createPageMetadata, type Locale } from '@/lib/seo';

const getPackage = cache(async (id: string) => {
  try {
    const pkg = await getPackageByIdApi(id, { client: serverApi });
    if (!pkg) notFound();
    return pkg;
  } catch (error) {
    if (toError(error).status === 404) notFound();
    throw error;
  }
});

type Props = { params: Promise<{ id: string; locale: string }> };

export async function generateMetadata({ params }: Props) {
  const { id, locale: routeLocale } = await params;
  const locale = routeLocale as Locale;
  const pkg = await getPackage(id);
  const firstImage = pkg.packageItems.find((item) => item.primaryImageCardUrl)?.primaryImageCardUrl;

  return createPageMetadata(locale, 'package', `/packages/${encodeURIComponent(id)}`, {
    title: pkg.name,
    description: pkg.description?.trim() || undefined,
    image: firstImage
      ? {
          url: new URL(firstImage, APIURL).toString(),
          alt: pkg.name,
        }
      : undefined,
  });
}

export default async function PackageDetailsPage({ params }: Props) {
  const { id, locale: routeLocale } = await params;
  const locale = routeLocale as Locale;
  const pkg = await getPackage(id);

  return <PackageDetailsView pkg={pkg} locale={locale} />;
}

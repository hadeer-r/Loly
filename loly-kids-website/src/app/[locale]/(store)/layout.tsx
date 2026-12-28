import { cookies } from 'next/headers';
import Navbar from '../../../../components/Navbar';
import Footer from '../../../../components/Footer';
import { getMe } from '../../../../features/profile/api/getMe';
import { getCachedCategories } from '../../../../features/categories/api/getCachedCategories';
import serverApi from '../../../../axios/apiServer';
import { Category } from '../../../../features/categories/categories.types';
import { routing } from '../../../../i18n/routing';

export default async function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();

  // proxy.ts refreshes a missing/expired access token from the refresh cookie,
  // so only treat the visitor as a guest when neither cookie exists.
  const hasSession = Boolean(
    cookieStore.get('loly_access')?.value ||
      cookieStore.get('loly_refresh')?.value,
  );

  // Same locale source apiServer uses for Accept-Language, limited to supported locales.
  const cookieLocale = cookieStore.get('NEXT_LOCALE')?.value;
  const locale = routing.locales.find((l) => l === cookieLocale) ?? 'ar';

  const [userResult, categoriesResult] = await Promise.allSettled([
    hasSession ? getMe({ client: serverApi }) : Promise.resolve(null),
    getCachedCategories(locale),
  ]);

  const currentUser =
    userResult.status === 'fulfilled' ? userResult.value : null;
  const categories: Category[] =
    categoriesResult.status === 'fulfilled' ? categoriesResult.value : [];

  return (
    <>
      <Navbar
        isAuthenticated={currentUser?.role === 'Customer'}
        categories={categories}
      />
      {children}
      <Footer />
    </>
  );
}

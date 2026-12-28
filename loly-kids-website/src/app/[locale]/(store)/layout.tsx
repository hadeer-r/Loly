import { cookies } from 'next/headers';
import Navbar from '../../../../components/Navbar';
import AdminNavbar from '../../../../components/adminNavbar';
import SupportNavbar from '../../../../components/supportNavbar';
import Footer from '../../../../components/Footer';
import { getAdminMe } from '../../../../features/profile/api/getAdmin';
import { getCachedCategories } from '../../../../features/categories/api/getCachedCategories';
import serverApi from '../../../../axios/apiServer';
import { Category } from '../../../../features/categories/categories.types';
import { routing } from '../../../../i18n/routing';

export default async function StoreLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: rawLocale } = await params;
  const locale = routing.locales.includes(
    rawLocale as (typeof routing.locales)[number]
  )
    ? rawLocale
    : routing.defaultLocale;

  const cookieStore = await cookies();
  const hasAccessToken = Boolean(cookieStore.get('loly_access')?.value);

  const [userResult, categoriesResult] = await Promise.allSettled([
    hasAccessToken ? getAdminMe({ client: serverApi }) : Promise.resolve(null),
    getCachedCategories(locale),
  ]);

  const currentUser =
    userResult.status === 'fulfilled' ? (userResult.value?.user ?? null) : null;
  const categories: Category[] =
    categoriesResult.status === 'fulfilled' ? categoriesResult.value : [];

  return (
    <>
      {currentUser?.role === 'Admin' ? (
        <AdminNavbar admin={currentUser} />
      ) : currentUser?.role === 'Support' ? (
        <SupportNavbar />
      ) : (
        <Navbar
          isAuthenticated={currentUser?.role === 'Customer'}
          categories={categories}
        />
      )}
      {children}
      <Footer />
    </>
  );
}

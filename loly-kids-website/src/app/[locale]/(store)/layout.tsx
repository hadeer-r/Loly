
import { cookies } from 'next/headers';
import Navbar from '../../../../components/Navbar';
import AdminNavbar from '../../../../components/adminNavbar';
import SupportNavbar from '../../../../components/supportNavbar';
import Footer from '../../../../components/Footer';
import { getMe } from '../../../../features/profile/api/getMe';
import { getCachedCategories } from '../../../../features/categories/api/getCachedCategories';
import { getAdminMe } from '../../../../features/profile/api/getAdmin';
import serverApi from '../../../../axios/apiServer';
import { Category } from '../../../../features/categories/categories.types';
import { routing } from '../../../../i18n/routing';

export default async function StoreLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const cookieStore = await cookies();

  const hasSession = Boolean(
    cookieStore.get('loly_access')?.value ||
      cookieStore.get('loly_refresh')?.value,
  );

  const cookieLocale = cookieStore.get('NEXT_LOCALE')?.value;
  const locale = routing.locales.find((l) => l === cookieLocale) ?? 'ar';

  // Fetch user and categories in parallel.
  const [userResult, categoriesResult] = await Promise.allSettled([
    hasSession ? getMe({ client: serverApi }) : Promise.resolve(null),
    getCachedCategories(locale),
  ]);

  let currentUser =
    userResult.status === 'fulfilled' ? userResult.value : null;

  // Fall back to the admin endpoint if the regular user endpoint fails.
  if (hasSession && !currentUser) {
    try {
      const currentAdmin = await getAdminMe({ client: serverApi });
      currentUser = currentAdmin?.user ?? null;
    } catch {
      currentUser = null;
    }
  }

  const categories: Category[] =
    categoriesResult.status === 'fulfilled'
      ? categoriesResult.value
      : [];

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

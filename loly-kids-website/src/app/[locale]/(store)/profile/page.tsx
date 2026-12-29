import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';
import { redirect } from 'next/navigation';
import { createPageMetadata, type Locale } from '@/lib/seo';
import serverApi from '../../../../../axios/apiServer';
import { getAddresses } from '../../../../../features/profile/api/get-addresses';
import { getMyOrdersApi } from '../../../../../features/profile/api/get-my-orders';
import { getMe } from '../../../../../features/profile/api/getMe';
import ProfileView from '../../../../../features/profile/components/ProfileView';
import { profileKeys } from '../../../../../features/profile/utils/profile.keys';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return createPageMetadata(locale as Locale, 'profile', '/profile', { noIndex: true });
}

export default async function Page() {
  const queryClient = new QueryClient();

  // check the user first, before any other request
  const user = await queryClient.fetchQuery({
    queryKey: profileKeys.me,
    queryFn: () => getMe({ client: serverApi }),
  });
  if (!user) redirect('/login');

  await Promise.all([
    queryClient.prefetchQuery({
      queryKey: profileKeys.addresses,
      queryFn: () => getAddresses({ client: serverApi }),
    }),
  queryClient.prefetchQuery({
  queryKey: ['me', 'orders', 1], // same key as useMyOrders(1)
  queryFn: () => getMyOrdersApi({ page: 1, client: serverApi }),
}),
  ]);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ProfileView />
    </HydrationBoundary>
  );
}
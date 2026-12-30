import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';
import serverApi from '../../../../../../axios/apiServer';
import { getAdminOffersApi } from '../../../../../../features/admin/Offers/api/offers.api';
import OffersClient from '../../../../../../features/admin/Offers/components/OffersClient';
import { adminOfferKeys } from '../../../../../../features/admin/Offers/utils/offers.keys';

export default async function AdminOffersPage() {
  const queryClient = new QueryClient();
  const query = { page: 1, pageSize: 20 };

  await queryClient.prefetchQuery({
    queryKey: adminOfferKeys.list(query),
    queryFn: () => getAdminOffersApi({ client: serverApi, query }),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <OffersClient />
    </HydrationBoundary>
  );
}

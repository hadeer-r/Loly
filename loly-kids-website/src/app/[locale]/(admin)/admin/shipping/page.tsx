import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';
import serverApi from '../../../../../../axios/apiServer';
import { getAdminGovernoratesApi } from '../../../../../../features/admin/Shipping/api/shipping.api';
import ShippingClient from '../../../../../../features/admin/Shipping/components/ShippingClient';
import { adminShippingKeys } from '../../../../../../features/admin/Shipping/utils/shipping.keys';

export default async function AdminShippingPage() {
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: adminShippingKeys.governorates(),
    queryFn: () => getAdminGovernoratesApi({ client: serverApi }),
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <ShippingClient />
    </HydrationBoundary>
  );
}

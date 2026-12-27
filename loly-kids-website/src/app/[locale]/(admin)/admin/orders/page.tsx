import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';
import serverApi from '../../../../../../axios/apiServer';
import { getAdminOrdersApi } from '../../../../../../features/admin/Orders/api/orders.api';
import OrdersClient from '../../../../../../features/admin/Orders/components/OrdersClient';
import { orderKeys } from '../../../../../../features/admin/Orders/utils/orders.keys';

export default async function AdminOrdersPage() {
  const queryClient = new QueryClient();
  const query = { page: 1, pageSize: 20 };
  await queryClient.prefetchQuery({
    queryKey: orderKeys.list(query),
    queryFn: () => getAdminOrdersApi({ client: serverApi, query }),
  });
  return <HydrationBoundary state={dehydrate(queryClient)}><OrdersClient /></HydrationBoundary>;
}

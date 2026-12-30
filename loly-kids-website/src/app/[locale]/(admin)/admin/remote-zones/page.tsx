import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';
import serverApi from '../../../../../../axios/apiServer';
import { getRemoteZonesApi } from '../../../../../../features/admin/RemoteZones/api/remote-zones.api';
import { remoteZoneKeys } from '../../../../../../features/admin/RemoteZones/utils/remote-zones.keys';
import RemoteZonesClient from '../../../../../../features/admin/RemoteZones/components/RemoteZonesClient';
import { createPageMetadata, type Locale } from '@/lib/seo';

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return createPageMetadata(locale as Locale, 'adminRemoteZones', '/admin/remote-zones', { noIndex: true });
}

export default async function RemoteZonesPage() {
  const queryClient = new QueryClient();
  await queryClient.prefetchQuery({
    queryKey: remoteZoneKeys.all,
    queryFn: () => getRemoteZonesApi({ client: serverApi }),
  });
  return <HydrationBoundary state={dehydrate(queryClient)}><RemoteZonesClient /></HydrationBoundary>;
}

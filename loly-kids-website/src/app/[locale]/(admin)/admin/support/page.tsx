import { dehydrate, HydrationBoundary, QueryClient } from '@tanstack/react-query';
import serverApi from '../../../../../../axios/apiServer';
import { getSupportAccounts } from '../../../../../../features/admin/Support/api/support.api';
import SupportClient from '../../../../../../features/admin/Support/components/SupportClient';
import { supportKeys } from '../../../../../../features/admin/Support/utils/support.keys';
import { createPageMetadata, type Locale } from '@/lib/seo';

const query = { page: 1, pageSize: 20 };

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return createPageMetadata(locale as Locale, 'adminSupport', '/admin/support', { noIndex: true });
}

export default async function SupportPage() {
  const queryClient = new QueryClient();
  await queryClient.prefetchQuery({
    queryKey: supportKeys.list(query),
    queryFn: () => getSupportAccounts({ client: serverApi, query }),
  });
  return <HydrationBoundary state={dehydrate(queryClient)}><SupportClient /></HydrationBoundary>;
}

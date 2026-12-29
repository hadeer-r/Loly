import type { AxiosInstance } from 'axios';
import api from '../../../axios/apiClient';
import {
  DEFAULT_PACKAGES_PAGE_SIZE,
  PACKAGE_PRICE_OFFER_TYPE,
  type Package,
  type PackagesQuery,
  type PackagesResponse,
} from '../packages.types';

export const getPackagesApi = async (
  query: PackagesQuery,
  { client = api, signal }: { client?: AxiosInstance; signal?: AbortSignal } = {},
) => {
  const page = Math.max(1, query.page);
  const pageSize = query.pageSize ?? DEFAULT_PACKAGES_PAGE_SIZE;

  const res = await client.get<PackagesResponse>('offers', {
    params: {
      page,
      type: PACKAGE_PRICE_OFFER_TYPE,
      pageSize,
    },
    signal,
  });

  return res.data;
};

const MAX_LOOKUP_PAGES = 10;

export const getPackageByIdApi = async (
  id: string,
  { client = api, signal }: { client?: AxiosInstance; signal?: AbortSignal } = {},
): Promise<Package | null> => {
  let page = 1;
  let totalPages = 1;

  while (page <= totalPages && page <= MAX_LOOKUP_PAGES) {
    const data = await getPackagesApi(
      { page, pageSize: DEFAULT_PACKAGES_PAGE_SIZE },
      { client, signal },
    );

    const match = data.items.find((item) => item.id === id);
    if (match) return match;

    totalPages = Math.max(1, Math.ceil(data.totalCount / (data.pageSize || DEFAULT_PACKAGES_PAGE_SIZE)));
    page += 1;
  }

  return null;
};

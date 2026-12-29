import type { AxiosInstance } from 'axios';
import api from '../../../axios/apiClient';
import {
  BUY_GET_OFFER_TYPE,
  DEFAULT_BUY_GET_PAGE_SIZE,
  type BuyGetOffer,
  type BuyGetOffersQuery,
  type BuyGetOffersResponse,
} from '../buyGet.types';

export const getBuyGetOffersApi = async (
  query: BuyGetOffersQuery,
  { client = api, signal }: { client?: AxiosInstance; signal?: AbortSignal } = {},
) => {
  const page = Math.max(1, query.page);
  const pageSize = query.pageSize ?? DEFAULT_BUY_GET_PAGE_SIZE;

  const res = await client.get<BuyGetOffersResponse>('offers', {
    params: {
      page,
      type: BUY_GET_OFFER_TYPE,
      pageSize,
    },
    signal,
  });

  return res.data;
};

const MAX_LOOKUP_PAGES = 10;

export const getBuyGetOfferByIdApi = async (
  id: string,
  { client = api, signal }: { client?: AxiosInstance; signal?: AbortSignal } = {},
): Promise<BuyGetOffer | null> => {
  let page = 1;
  let totalPages = 1;

  while (page <= totalPages && page <= MAX_LOOKUP_PAGES) {
    const data = await getBuyGetOffersApi(
      { page, pageSize: DEFAULT_BUY_GET_PAGE_SIZE },
      { client, signal },
    );

    const match = data.items.find((item) => item.id === id);
    if (match) return match;

    totalPages = Math.max(
      1,
      Math.ceil(data.totalCount / (data.pageSize || DEFAULT_BUY_GET_PAGE_SIZE)),
    );
    page += 1;
  }

  return null;
};

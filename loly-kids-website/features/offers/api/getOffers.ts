import type { AxiosInstance } from 'axios';
import api from '../../../axios/apiClient';
import type {
  OfferTypeCode,
  OfferTypeString,
  PublicOffersResponse,
} from '../offers.types';

export interface GetPublicOffersParams {
  page?: number;
  pageSize?: number;
  type?: OfferTypeCode | OfferTypeString;
  isFeatured?: boolean;
}

export async function getPublicOffersApi(
  params: GetPublicOffersParams = {},
  { client = api, signal }: { client?: AxiosInstance; signal?: AbortSignal } = {}
): Promise<PublicOffersResponse> {
  const res = await client.get<PublicOffersResponse>('offers', {
    params: {
      page: params.page ?? 1,
      pageSize: params.pageSize ?? 20,
      ...(params.type !== undefined ? { type: params.type } : {}),
      ...(params.isFeatured !== undefined ? { isFeatured: params.isFeatured } : {}),
    },
    signal,
  });
  return res.data;
}

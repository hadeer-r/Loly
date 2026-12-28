import type { AxiosInstance, AxiosRequestConfig } from 'axios';
import api from '../../../axios/apiClient';
import type { Cart } from '../cart.types';

type CartRequestConfig = AxiosRequestConfig & {
  _skipAuthRefresh?: boolean;
};

export const getCartApi = async ({
  client = api,
  signal,
  skipAuthRefresh = false,
}: {
  client?: AxiosInstance;
  signal?: AbortSignal;
  skipAuthRefresh?: boolean;
} = {}) => {
  const config: CartRequestConfig = {
    signal,
    ...(skipAuthRefresh ? { _skipAuthRefresh: true } : {}),
  };

  return (await client.get<Cart>('cart', config)).data;
};
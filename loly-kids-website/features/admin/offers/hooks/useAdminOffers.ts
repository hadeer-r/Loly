'use client';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { toast } from 'sonner';
import {
  createOfferApi,
  deleteOfferApi,
  getAdminOfferApi,
  getAdminOffersApi,
  updateOfferApi,
  type GetAdminOffersParams,
} from '../api/offers-api';
import type { OfferMutationBody } from '../offers.types';

export const adminOfferKeys = {
  all: ['admin', 'offers'] as const,
  list: (params: GetAdminOffersParams) => ['admin', 'offers', 'list', params] as const,
  detail: (id: string) => ['admin', 'offers', 'detail', id] as const,
};

export const useAdminOffers = (params: GetAdminOffersParams = {}) =>
  useQuery({
    queryKey: adminOfferKeys.list(params),
    queryFn: ({ signal }) => getAdminOffersApi(params, signal),
  });

export const useAdminOffer = (id?: string) =>
  useQuery({
    queryKey: adminOfferKeys.detail(id ?? ''),
    queryFn: ({ signal }) => getAdminOfferApi(id!, signal),
    enabled: Boolean(id),
  });

export const useCreateOffer = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (body: OfferMutationBody) => createOfferApi(body),
    onSuccess: () => {
      toast.success('Offer created');
      qc.invalidateQueries({ queryKey: adminOfferKeys.all });
    },
  });
};

export const useUpdateOffer = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ id, body }: { id: string; body: OfferMutationBody }) =>
      updateOfferApi(id, body),
    onSuccess: () => {
      toast.success('Offer updated');
      qc.invalidateQueries({ queryKey: adminOfferKeys.all });
    },
  });
};

export const useDeleteOffer = () => {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => deleteOfferApi(id),
    onSuccess: () => {
      toast.success('Offer deleted');
      qc.invalidateQueries({ queryKey: adminOfferKeys.all });
    },
  });
};

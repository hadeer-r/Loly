// hooks/useSaveProduct.ts
'use client';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import type { UseFormSetError } from 'react-hook-form';
import { toast } from 'sonner';
import { createProductApi } from '../api/create-product';
import * as actions from '../api/product-actions';
import type { ProductValues } from '../schemas/schema';
import { setFormErrors } from '../../../../lib/set-form-errors';
import { toBody } from '../utils/to-body';

export interface PendingProductImage {
  file: File;
  variantId: string | null;
}

export interface ImageVariantUpdate {
  imageId: string;
  variantId: string | null;
}

interface SaveInput {
  values: ProductValues;
  original?: { id: string; values: ProductValues; lastSortOrder: number };
  newFiles: PendingProductImage[];
  removedImageIds: string[];
  imageVariantUpdates?: ImageVariantUpdate[];
}

const withoutStock = (v: ProductValues) => {
  const body = toBody(v);
  return JSON.stringify({ ...body, variants: body.variants.map((x) => ({ ...x, stockQuantity: 0 })) });
};

async function save({
  values,
  original,
  newFiles,
  removedImageIds,
  imageVariantUpdates = [],
}: SaveInput) {
  let id = original?.id;

  if (!original) {
    id = (await createProductApi(toBody(values))).id; // check the response shape
  }
   else {
    // publication first: it is safe to send again if the next step fails
    if (values.isActive !== original.values.isActive) await actions.setPublicationApi(original.id, values.isActive);

    if (withoutStock(values) !== withoutStock(original.values)) {
      await actions.updateProductApi(original.id, toBody(values));
    } else {
      for (const variant of values.variants) {
        const old = original.values.variants.find((o) => o.variantId === variant.variantId);
        if (variant.variantId && old?.stockQuantity !== variant.stockQuantity) {
          await actions.updateStockApi(original.id, variant.variantId, variant.stockQuantity);
        }
      }
    }
  }

  // the product is saved, so an image error must not make the user create it twice
  const removedSet = new Set(removedImageIds);
  const validVariantUpdates = imageVariantUpdates.filter((u) => !removedSet.has(u.imageId));
  const start = original?.lastSortOrder ?? 0;
  const results = await Promise.allSettled([
    ...removedImageIds.map((imageId) => actions.deleteImageApi(id!, imageId)),
    ...validVariantUpdates.map(({ imageId, variantId }) =>
      actions.updateImageVariantApi(id!, imageId, variantId)
    ),
    ...newFiles.map((item, i) =>
      actions.uploadImageApi(id!, item.file, start + i + 1, item.variantId)
    ),
  ]);

  return { failedImages: results.filter((r) => r.status === 'rejected').length };
}

export const useSaveProduct = (setError: UseFormSetError<ProductValues>) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: save,
    meta: { inlineError: true },
    onSuccess: ({ failedImages }) => {
      if (failedImages) toast.warning(`Product saved, but ${failedImages} image action(s) failed. Edit it to retry.`);
      else toast.success('Product saved');
    },
    onError: (error, { values }) => setFormErrors(error, values, setError),
    onSettled: () => queryClient.invalidateQueries({ queryKey: ['admin', 'products'] }),
  });
};
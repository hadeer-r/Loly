'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import type { ProductImage } from '../../../productDetails/product.types';
import { mediaUrl } from '../../../productDetails/utils/media-url';
import type { PendingProductImage } from '../hooks/useSaveProduct';

export interface ImageVariantOption {
  id: string;
  sku: string;
  size: string | null;
  color: string | null;
}

export function formatVariantLabel(variant: ImageVariantOption): string {
  const details = [variant.color, variant.size]
    .map((part) => part?.trim())
    .filter(Boolean)
    .join(' / ');

  if (details && variant.sku?.trim()) {
    return `${details} (${variant.sku.trim()})`;
  }
  return details || variant.sku?.trim() || variant.id;
}

export default function ImagesField({
  images,
  files,
  variants,
  variantOverrides,
  onChangeImageVariant,
  onChangePendingVariant,
  onRemove,
  onRemoveFile,
  onAdd,
}: {
  images: ProductImage[];
  files: PendingProductImage[];
  variants: ImageVariantOption[];
  variantOverrides: Record<string, string | null>;
  onChangeImageVariant: (imageId: string, variantId: string | null) => void;
  onChangePendingVariant: (index: number, variantId: string | null) => void;
  onRemove: (id: string) => void;
  onRemoveFile: (index: number) => void;
  onAdd: (items: PendingProductImage[]) => void;
}) {
  const t = useTranslations('AdminProducts');
  const [uploadVariantId, setUploadVariantId] = useState<string>('');

  const variantMap = new Map(variants.map((v) => [v.id, v]));
  const sortedImages = [...images].sort((a, b) => a.sortOrder - b.sortOrder);

  const effectiveVariantId = (img: ProductImage): string | null =>
    Object.prototype.hasOwnProperty.call(variantOverrides, img.id)
      ? variantOverrides[img.id]
      : img.variantId ?? null;

  const selectedUploadVariantId =
    uploadVariantId && variantMap.has(uploadVariantId) ? uploadVariantId : '';

  return (
    <div className="space-y-4 mb-5">
      {sortedImages.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {sortedImages.map((img) => {
            const currentVariantId = effectiveVariantId(img);
            const linkedVariant = currentVariantId ? variantMap.get(currentVariantId) : undefined;
            const isGeneral = !currentVariantId;

            return (
              <div
                key={img.id}
                className="rounded-2xl border border-gray-100 bg-gray-50/70 p-2 space-y-2"
              >
                <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-white">
                  <Image
                    src={mediaUrl(img.cardThumbnailUrl)}
                    alt=""
                    fill
                    sizes="140px"
                    className="object-cover"
                  />
                  <button
                    type="button"
                    aria-label={t('removeImage')}
                    onClick={() => onRemove(img.id)}
                    className="absolute top-1.5 end-1.5 bg-white/95 text-gray-700 hover:text-red-600 rounded-full w-6 h-6 flex items-center justify-center text-xs shadow-sm"
                  >
                    ✕
                  </button>
                  <span
                    className={`absolute bottom-1.5 start-1.5 max-w-[calc(100%-0.75rem)] truncate rounded-full px-2 py-0.5 text-[10px] font-bold shadow-sm ${
                      isGeneral
                        ? 'bg-gray-900/80 text-white'
                        : 'bg-loly-sky/95 text-white'
                    }`}
                  >
                    {isGeneral
                      ? t('generalImage')
                      : linkedVariant
                        ? formatVariantLabel(linkedVariant)
                        : t('variantImage')}
                  </span>
                </div>

                {variants.length > 0 && (
                  <div className="space-y-1">
                    <select
                      aria-label={t('imageVariant')}
                      value={currentVariantId ?? ''}
                      onChange={(e) =>
                        onChangeImageVariant(img.id, e.target.value ? e.target.value : null)
                      }
                      className="w-full rounded-xl border border-gray-200 bg-white px-2 py-1.5 text-xs text-gray-700 focus:outline-none focus:border-loly-sky"
                    >
                      <option value="">{t('generalImageOption')}</option>
                      {variants.map((v) => (
                        <option key={v.id} value={v.id}>
                          {formatVariantLabel(v)}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {files.length > 0 && (
        <div className="space-y-2">
          {files.map((item, i) => (
            <div
              key={`${item.file.name}-${i}`}
              className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-gray-100 bg-gray-50 px-3 py-2 text-xs"
            >
              <span className="truncate font-medium text-gray-700 max-w-[220px]">
                {item.file.name}
              </span>
              <div className="flex items-center gap-2">
                {variants.length > 0 ? (
                  <select
                    aria-label={t('imageVariant')}
                    value={item.variantId ?? ''}
                    onChange={(e) =>
                      onChangePendingVariant(i, e.target.value ? e.target.value : null)
                    }
                    className="rounded-xl border border-gray-200 bg-white px-2.5 py-1 text-xs text-gray-700 focus:outline-none focus:border-loly-sky"
                  >
                    <option value="">{t('generalImageOption')}</option>
                    {variants.map((v) => (
                      <option key={v.id} value={v.id}>
                        {formatVariantLabel(v)}
                      </option>
                    ))}
                  </select>
                ) : (
                  <span className="rounded-full bg-gray-200 px-2 py-0.5 text-[10px] font-bold text-gray-600">
                    {t('generalImage')}
                  </span>
                )}
                <button
                  type="button"
                  onClick={() => onRemoveFile(i)}
                  className="text-red-500 font-bold hover:underline"
                >
                  {t('remove')}
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="space-y-2">
        {variants.length > 0 ? (
          <div className="flex flex-col sm:flex-row sm:items-center gap-2">
            <label className="text-xs font-semibold text-gray-600 shrink-0">
              {t('uploadForVariant')}
            </label>
            <select
              aria-label={t('uploadForVariant')}
              value={selectedUploadVariantId}
              onChange={(e) => setUploadVariantId(e.target.value)}
              className="w-full sm:w-auto flex-1 rounded-2xl border border-gray-200 bg-white px-3 py-2 text-xs text-gray-700 focus:outline-none focus:border-loly-sky"
            >
              <option value="">{t('generalImageOption')}</option>
              {variants.map((v) => (
                <option key={v.id} value={v.id}>
                  {formatVariantLabel(v)}
                </option>
              ))}
            </select>
          </div>
        ) : (
          <p className="text-xs text-gray-400">{t('saveProductToAssignVariants')}</p>
        )}

        <label className="block border-2 border-dashed border-gray-200 rounded-[2rem] p-6 bg-gray-50 text-center text-xs font-bold text-gray-400 cursor-pointer hover:border-loly-sky/60 transition-colors">
          {t('uploadProductImages')}
          <input
            type="file"
            accept="image/*"
            multiple
            className="sr-only"
            onChange={(e) => {
              const picked = Array.from(e.target.files ?? []);
              if (picked.length > 0) {
                const targetVariantId = selectedUploadVariantId || null;
                onAdd(picked.map((file) => ({ file, variantId: targetVariantId })));
              }
              e.target.value = '';
            }}
          />
        </label>
      </div>
    </div>
  );
}

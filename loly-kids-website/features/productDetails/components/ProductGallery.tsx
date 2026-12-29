'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import Image from 'next/image';
import { ProductImage } from '../product.types';
import { mediaUrl } from '../utils/media-url';
import { getAllProductImages, getInitialMainImage } from '../utils/variant-images';

export default function ProductGallery({
  images,
  name,
  activeImageId,
  onSelectImage,
}: {
  images: ProductImage[];
  name: string;
  activeImageId?: string | null;
  onSelectImage?: (imageId: string) => void;
}) {
  const t = useTranslations('ProductDetails');
  const allProductImages = getAllProductImages(images);
  const defaultMainImage = getInitialMainImage(allProductImages);

  const [internalActiveId, setInternalActiveId] = useState<string | null>(
    () => defaultMainImage?.id ?? null
  );

  const currentId =
    activeImageId !== undefined ? activeImageId : internalActiveId;
  const mainImage =
    allProductImages.find((img) => img.id === currentId) ?? defaultMainImage;

  const handleSelect = (imageId: string) => {
    if (onSelectImage) {
      onSelectImage(imageId);
    } else {
      setInternalActiveId(imageId);
    }
  };

  return (
    <div className="space-y-4">
      <div className="relative aspect-square rounded-[3rem] overflow-hidden bg-gray-50 border border-gray-100">
        {mainImage && (
          <Image
            src={mediaUrl(mainImage.detailUrl)}
            alt={name}
            fill
            priority
            sizes="(max-width: 1024px) 100vw, 50vw"
            className="object-cover"
          />
        )}
      </div>

      {allProductImages.length > 1 && (
        <div className="flex gap-3 overflow-x-auto">
          {allProductImages.map((image, i) => {
            const isActive = mainImage?.id === image.id;
            return (
              <button
                key={image.id}
                type="button"
                onClick={() => handleSelect(image.id)}
                aria-label={t('image', { number: i + 1 })}
                aria-pressed={isActive}
                className={`relative w-20 h-20 shrink-0 rounded-2xl overflow-hidden border-2 transition-colors ${
                  isActive ? 'border-loly-pink' : 'border-transparent hover:border-gray-200'
                }`}
              >
                <Image
                  src={mediaUrl(image.cardThumbnailUrl)}
                  alt=""
                  fill
                  sizes="80px"
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}

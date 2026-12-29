'use client';

import { useMemo, useState, type ReactNode } from 'react';
import type { ProductDetails } from '../product.types';
import {
  findVariantImage,
  getAllProductImages,
  getInitialMainImage,
} from '../utils/variant-images';
import ProductGallery from './ProductGallery';
import ProductPurchase, {
  isSizeAvailableForColor,
  resolveVariantSelection,
} from './ProductPurchase';

export default function ProductDetailsInteractive({
  product,
  name,
  infoSlot,
}: {
  product: ProductDetails;
  name: string;
  infoSlot: ReactNode;
}) {
  const allProductImages = useMemo(
    () => getAllProductImages(product.images),
    [product.images]
  );

  const [size, setSize] = useState<string | null>(null);
  const [color, setColor] = useState<string | null>(null);
  const [sizeUnavailable, setSizeUnavailable] = useState(false);
  const [activeImageId, setActiveImageId] = useState<string | null>(
    () => getInitialMainImage(allProductImages)?.id ?? null
  );

  const updateMainImageForSelection = (
    nextSize: string | null,
    nextColor: string | null
  ) => {
    const { activeColor, variant } = resolveVariantSelection(
      product.variants,
      nextSize,
      nextColor
    );
    const matchedImage = findVariantImage(
      allProductImages,
      product.variants,
      variant,
      activeColor
    );
    if (matchedImage) {
      setActiveImageId(matchedImage.id);
    }
  };

  const handleColorChange = (nextColor: string) => {
    const nextSize =
      size && !isSizeAvailableForColor(product.variants, nextColor, size)
        ? null
        : size;

    setColor(nextColor);
    if (size && nextSize === null) {
      setSize(null);
      setSizeUnavailable(true);
    } else {
      setSizeUnavailable(false);
    }

    updateMainImageForSelection(nextSize, nextColor);
  };

  const handleSizeChange = (nextSize: string | null) => {
    setSize(nextSize);
    setSizeUnavailable(false);
    updateMainImageForSelection(nextSize, color);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
      <ProductGallery
        key={product.id}
        images={allProductImages}
        name={name}
        activeImageId={activeImageId}
        onSelectImage={setActiveImageId}
      />
      <div className="space-y-8">
        {infoSlot}
        <ProductPurchase
          key={product.id}
          product={product}
          size={size}
          color={color}
          sizeUnavailable={sizeUnavailable}
          onSizeChange={handleSizeChange}
          onColorChange={handleColorChange}
        />
      </div>
    </div>
  );
}

'use client';

import { useState, type ReactNode } from 'react';
import type { ProductDetails } from '../product.types';
import { getDisplayedProductImages } from '../utils/variant-images';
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
  const [size, setSize] = useState<string | null>(null);
  const [color, setColor] = useState<string | null>(null);
  const [sizeUnavailable, setSizeUnavailable] = useState(false);

  const { activeColor, variant } = resolveVariantSelection(
    product.variants,
    size,
    color
  );

  const displayedImages = getDisplayedProductImages(
    product.images,
    product.variants,
    variant,
    activeColor
  );
  const galleryKey = `${product.id}:${displayedImages.map((img) => img.id).join(',')}`;

  const handleColorChange = (nextColor: string) => {
    setColor(nextColor);
    if (size && !isSizeAvailableForColor(product.variants, nextColor, size)) {
      setSize(null);
      setSizeUnavailable(true);
    } else {
      setSizeUnavailable(false);
    }
  };

  const handleSizeChange = (nextSize: string | null) => {
    setSize(nextSize);
    setSizeUnavailable(false);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
      <ProductGallery key={galleryKey} images={displayedImages} name={name} />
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

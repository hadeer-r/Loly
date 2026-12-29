import type { ProductImage, ProductVariant } from '../product.types';

const normalizeColor = (color: string | null | undefined): string =>
  color?.trim().toLowerCase() ?? '';

/**
 * Returns the complete, deduplicated, sortOrder-sorted list of ALL product images
 * (general + all variant-specific images) for the thumbnail gallery.
 */
export function getAllProductImages(images: ProductImage[]): ProductImage[] {
  const seen = new Set<string>();
  const uniqueImages: ProductImage[] = [];

  for (const image of [...images].sort((a, b) => a.sortOrder - b.sortOrder)) {
    if (!seen.has(image.id)) {
      seen.add(image.id);
      uniqueImages.push(image);
    }
  }

  return uniqueImages;
}

/**
 * Resolves the initial main image on page load:
 * 1. First general image (`variantId === null`), if any exist.
 * 2. Otherwise, the first available product image (even if variant-specific).
 * 3. `null` only if the product has no images at all.
 */
export function getInitialMainImage(allProductImages: ProductImage[]): ProductImage | null {
  if (!allProductImages.length) return null;

  const firstGeneral = allProductImages.find(
    (image) => (image.variantId ?? null) === null
  );
  return firstGeneral ?? allProductImages[0];
}

/**
 * Finds the best matching image for a selected variant or color:
 * 1. First image directly associated with `selectedVariant.id`.
 * 2. Otherwise, if `selectedColor` (or `selectedVariant.color`) is present,
 *    first image associated with any variant sharing that color.
 * 3. Returns `null` when no matching image exists (caller preserves current main image).
 */
export function findVariantImage(
  allProductImages: ProductImage[],
  variants: ProductVariant[],
  selectedVariant?: ProductVariant | null,
  selectedColor?: string | null
): ProductImage | null {
  if (selectedVariant) {
    const exactMatch = allProductImages.find(
      (image) => image.variantId === selectedVariant.id
    );
    if (exactMatch) {
      return exactMatch;
    }
  }

  const activeColor = normalizeColor(selectedVariant?.color ?? selectedColor);
  if (activeColor) {
    const sameColorVariantIds = new Set(
      variants
        .filter((variant) => normalizeColor(variant.color) === activeColor)
        .map((variant) => variant.id)
    );

    if (sameColorVariantIds.size > 0) {
      const colorMatch = allProductImages.find(
        (image) => image.variantId !== null && sameColorVariantIds.has(image.variantId)
      );
      if (colorMatch) {
        return colorMatch;
      }
    }
  }

  return null;
}

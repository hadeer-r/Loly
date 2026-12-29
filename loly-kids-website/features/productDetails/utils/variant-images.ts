import type { ProductImage, ProductVariant } from '../product.types';

const normalizeColor = (color: string | null | undefined): string =>
  color?.trim().toLowerCase() ?? '';

/**
 * Resolves which product images should be displayed in the gallery for the
 * current customer selection without making additional API requests:
 * 1. If a specific variant is selected and has images assigned to its `variantId`,
 *    display those images.
 * 2. Otherwise, if a color is active (from the selected variant or color picker)
 *    and any variant sharing that color has images, display those color-matched
 *    variant images (supports multi-size variants sharing one color).
 * 3. Otherwise, fall back to general product images (`variantId === null`).
 * 4. Never display images belonging to an unrelated variant or color.
 */
export function getDisplayedProductImages(
  images: ProductImage[],
  variants: ProductVariant[],
  selectedVariant?: ProductVariant | null,
  selectedColor?: string | null
): ProductImage[] {
  const generalImages = images.filter((image) => (image.variantId ?? null) === null);

  if (selectedVariant) {
    const exactVariantImages = images.filter(
      (image) => image.variantId === selectedVariant.id
    );
    if (exactVariantImages.length > 0) {
      return exactVariantImages;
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
      const colorImages = images.filter(
        (image) => image.variantId !== null && sameColorVariantIds.has(image.variantId)
      );
      if (colorImages.length > 0) {
        return colorImages;
      }
    }
  }

  return generalImages;
}

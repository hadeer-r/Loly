'use client';

import { useState } from 'react';
import { useTranslations } from 'next-intl';
import { FaExclamationTriangle } from 'react-icons/fa';
import ColorSwatches from '../../productDetails/components/ColorSwatches';
import OptionPicker from '../../productDetails/components/OptionPicker';
import {
  isSizeAvailableForColor,
  resolveVariantSelection,
} from '../../productDetails/components/ProductPurchase';
import type { ProductVariant } from '../../productDetails/product.types';
import {
  CART_ITEM_TYPE,
  type AddCartItemBody,
  type PackageItemSelectionRequest,
} from '../../cart/cart.types';
import type {
  PackageItemVariant,
  PublicOffer,
  PublicPackageItem,
} from '../offers.types';

function toProductVariants(variants: PackageItemVariant[]): ProductVariant[] {
  return variants.map((v) => ({
    id: v.id,
    sku: v.sku,
    size: v.size,
    color: v.color,
    stockQuantity: v.isInStock ? 1 : 0,
    isInStock: v.isInStock,
    priceDelta: 0,
    effectivePrice: v.effectivePrice,
    discountedEffectivePrice: null,
  }));
}

/**
 * Computes initial auto-resolved selections for customer-selectable package items
 * that only have a single in-stock variant (e.g., no color/size choice needed).
 */
export function getInitialPackageSelections(
  items: PublicPackageItem[]
): Record<number, string | null> {
  const initial: Record<number, string | null> = {};
  items.forEach((item, index) => {
    if (item.variantId !== null) return;
    const variants = item.variants ?? [];
    const resolved = resolveVariantSelection(toProductVariants(variants), null, null);
    initial[index] =
      resolved.variant?.id && resolved.variant.isInStock
        ? resolved.variant.id
        : null;
  });
  return initial;
}

/**
 * Validates that every admin-fixed item is in stock and every customer-selectable
 * item has a valid, in-stock variant selected from its actual backend variants.
 */
export function validatePackageSelections(
  offer: PublicOffer,
  selectionsByIndex: Record<number, string | null>
): {
  isValid: boolean;
  missingIndexes: number[];
  hasOutOfStockFixed: boolean;
} {
  const missingIndexes: number[] = [];
  let hasOutOfStockFixed = false;

  offer.packageItems.forEach((item, index) => {
    if (item.variantId !== null) {
      if (!item.isInStock) hasOutOfStockFixed = true;
      return;
    }

    const variants = item.variants ?? [];
    if (variants.length === 0) {
      missingIndexes.push(index);
      return;
    }

    const selectedId = selectionsByIndex[index] ?? null;
    const matched = variants.find((v) => v.id === selectedId && v.isInStock);
    if (!matched) {
      missingIndexes.push(index);
    }
  });

  return {
    isValid:
      offer.packageItems.length > 0 &&
      !hasOutOfStockFixed &&
      missingIndexes.length === 0,
    missingIndexes,
    hasOutOfStockFixed,
  };
}

/**
 * Builds the exact `POST /api/v1/cart/items` payload for a Package purchase.
 * Includes ONLY customer-selectable items (`item.variantId === null`) in
 * `packageItemSelections` and excludes admin-fixed items.
 */
export function buildPackageCartPayload(
  offer: PublicOffer,
  selectionsByIndex: Record<number, string | null>,
  quantity = 1
): AddCartItemBody {
  const seenProductIds = new Set<string>();
  const packageItemSelections: PackageItemSelectionRequest[] = [];

  offer.packageItems.forEach((item, index) => {
    if (item.variantId !== null) return; // Admin-fixed: never include
    const selectedVariantId = selectionsByIndex[index];
    if (!selectedVariantId || seenProductIds.has(item.productId)) return;
    seenProductIds.add(item.productId);
    packageItemSelections.push({
      productId: item.productId,
      variantId: selectedVariantId,
    });
  });

  return {
    itemType: CART_ITEM_TYPE.Package,
    productId: null,
    variantId: null,
    packageOfferId: offer.id,
    quantity,
    packageItemSelections,
  };
}

export default function PackageItemVariantSelector({
  item,
  onSelectVariant,
  onPreviewImageChange,
}: {
  item: PublicPackageItem;
  onSelectVariant: (variantId: string | null) => void;
  onPreviewImageChange?: (imageCardUrl: string | null) => void;
}) {
  const t = useTranslations('ProductDetails');
  const tOffers = useTranslations('OffersPage');

  const [size, setSize] = useState<string | null>(null);
  const [color, setColor] = useState<string | null>(null);
  const [sizeUnavailable, setSizeUnavailable] = useState(false);

  // Admin-fixed variant: display details only, never allow overriding.
  if (item.variantId) {
    const label = [item.variantColor, item.variantSize]
      .filter(Boolean)
      .join(' • ');
    return (
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="rounded-full bg-loly-sky/15 px-3 py-1 font-bold text-loly-sky">
          {tOffers('fixedVariant')}
        </span>
        <span className="font-semibold text-gray-700">
          {label || item.variantSku}
        </span>
        {item.variantSku && label && (
          <span className="text-gray-400">({item.variantSku})</span>
        )}
        {!item.isInStock && (
          <span className="rounded-full bg-red-50 px-2.5 py-0.5 font-bold text-red-500">
            {tOffers('outOfStock')}
          </span>
        )}
      </div>
    );
  }

  const rawVariants = item.variants ?? [];
  if (rawVariants.length === 0) {
    return (
      <p className="text-xs font-semibold text-red-500">
        {tOffers('noAvailableVariants')}
      </p>
    );
  }

  const productVariants = toProductVariants(rawVariants);
  const {
    colorOptions,
    activeColor,
    sizes,
    disabledSizes: unavailableByColor,
    activeSize,
    variant: resolvedVariant,
  } = resolveVariantSelection(productVariants, size, color);

  // Also disable sizes whose matching variant(s) for the active color are out of stock
  const disabledSizes = new Set(unavailableByColor);
  for (const sizeOption of sizes) {
    const hasInStock = rawVariants.some(
      (v) =>
        v.size === sizeOption &&
        (!activeColor || v.color === activeColor) &&
        v.isInStock
    );
    if (!hasInStock) {
      disabledSizes.add(sizeOption);
    }
  }

  const updatePreviewAndNotify = (
    nextSize: string | null,
    nextColor: string | null
  ) => {
    const resolved = resolveVariantSelection(
      productVariants,
      nextSize,
      nextColor
    );

    const matchedRaw = resolved.variant
      ? rawVariants.find((v) => v.id === resolved.variant?.id)
      : undefined;

    const validVariantId =
      matchedRaw && matchedRaw.isInStock ? matchedRaw.id : null;
    onSelectVariant(validVariantId);

    if (onPreviewImageChange) {
      const colorImage =
        matchedRaw?.imageCardUrl ??
        (resolved.activeColor
          ? rawVariants.find(
              (v) => v.color === resolved.activeColor && v.imageCardUrl
            )?.imageCardUrl ?? null
          : null);
      onPreviewImageChange(colorImage);
    }
  };

  const handleColorChange = (nextColor: string) => {
    const nextSize =
      size &&
      (!isSizeAvailableForColor(productVariants, nextColor, size) ||
        !rawVariants.some(
          (v) => v.color === nextColor && v.size === size && v.isInStock
        ))
        ? null
        : size;

    setColor(nextColor);
    if (size && nextSize === null) {
      setSize(null);
      setSizeUnavailable(true);
    } else {
      setSizeUnavailable(false);
    }

    updatePreviewAndNotify(nextSize, nextColor);
  };

  const handleSizeChange = (nextSize: string) => {
    if (disabledSizes.has(nextSize)) return;
    setSize(nextSize);
    setSizeUnavailable(false);
    updatePreviewAndNotify(nextSize, color);
  };

  return (
    <div className="space-y-4">
      <ColorSwatches
        label={t('selectColor')}
        options={colorOptions}
        value={activeColor}
        onChange={handleColorChange}
        unavailableLabel={t('outOfStock')}
      />

      <div className="space-y-2">
        <OptionPicker
          label={t('selectSize')}
          options={sizes}
          value={activeSize}
          disabledOptions={disabledSizes}
          onChange={handleSizeChange}
        />

        {sizeUnavailable && (
          <p
            role="alert"
            className="flex items-center gap-2 text-xs font-semibold text-amber-600"
          >
            <FaExclamationTriangle className="shrink-0" />
            <span>{t('sizeUnavailableForColor')}</span>
          </p>
        )}
      </div>

      {resolvedVariant && !resolvedVariant.isInStock && (
        <p className="flex items-center gap-2 text-xs font-bold text-red-500">
          <FaExclamationTriangle className="shrink-0" />
          <span>{t('outOfStock')}</span>
        </p>
      )}
    </div>
  );
}

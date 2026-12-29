'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { FaShoppingCart, FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa';
import ColorSwatches, { type ColorSwatchOption } from './ColorSwatches';
import OptionPicker from './OptionPicker';
import type { ProductDetails, ProductVariant } from '../product.types';
import { useAddToCart } from '../../cart/hooks/useAddToCart';

const unique = (values: (string | null)[]) => [
  ...new Set(values.filter((v): v is string => Boolean(v && v.trim()))),
];

export function resolveVariantSelection(
  variants: ProductVariant[],
  selectedSize: string | null,
  selectedColor: string | null
) {
  const colors = unique(variants.map((v) => v.color));
  const sizes = unique(variants.map((v) => v.size));

  const hasColors = colors.length > 0;
  const activeColor: string | null =
    colors.length === 1 ? colors[0] : selectedColor;

  const variantsForColor =
    hasColors && activeColor !== null
      ? variants.filter((v) => v.color === activeColor)
      : variants;

  const availableSizes = new Set(
    variantsForColor
      .map((v) => v.size)
      .filter((s): s is string => Boolean(s && s.trim()))
  );

  const disabledSizes = new Set(
    sizes.filter((sizeOption) => !availableSizes.has(sizeOption))
  );

  const requiresSize =
    sizes.length > 0 &&
    (activeColor === null ? true : availableSizes.size > 0);

  let activeSize: string | null = selectedSize;
  if (sizes.length === 1 && availableSizes.has(sizes[0])) {
    activeSize = sizes[0];
  } else if (activeSize !== null && !availableSizes.has(activeSize)) {
    activeSize = null;
  }

  const colorOptions: ColorSwatchOption[] = colors.map((colorOption) => ({
    value: colorOption,
    isAvailable: variants.some(
      (v) => v.color === colorOption && v.isInStock
    ),
  }));

  const hasAllRequiredOptions =
    (!hasColors || activeColor !== null) &&
    (!requiresSize || activeSize !== null);

  const variant: ProductVariant | undefined = hasAllRequiredOptions
    ? variants.find(
        (v) =>
          (!hasColors || v.color === activeColor) &&
          (!requiresSize || v.size === activeSize)
      )
    : undefined;

  return {
    colors,
    colorOptions,
    activeColor,
    sizes,
    availableSizes,
    disabledSizes,
    activeSize,
    variant,
  };
}

export function isSizeAvailableForColor(
  variants: ProductVariant[],
  color: string,
  size: string
): boolean {
  return variants.some((v) => v.color === color && v.size === size);
}

export default function ProductPurchase({
  product,
  size: controlledSize,
  color: controlledColor,
  sizeUnavailable: controlledSizeUnavailable,
  onSizeChange,
  onColorChange,
}: {
  product: ProductDetails;
  size?: string | null;
  color?: string | null;
  sizeUnavailable?: boolean;
  onSizeChange?: (value: string | null) => void;
  onColorChange?: (value: string) => void;
}) {
  const t = useTranslations('ProductDetails');
  const addToCart = useAddToCart();

  const [internalSize, setInternalSize] = useState<string | null>(null);
  const [internalColor, setInternalColor] = useState<string | null>(null);
  const [internalSizeUnavailable, setInternalSizeUnavailable] = useState(false);

  const size = controlledSize !== undefined ? controlledSize : internalSize;
  const color = controlledColor !== undefined ? controlledColor : internalColor;
  const sizeUnavailable =
    controlledSizeUnavailable !== undefined
      ? controlledSizeUnavailable
      : internalSizeUnavailable;

  const {
    colorOptions,
    activeColor,
    sizes,
    disabledSizes,
    activeSize,
    variant,
  } = resolveVariantSelection(product.variants, size, color);

  const price = variant?.effectivePrice ?? product.basePrice;

  const handleColorChange = (nextColor: string) => {
    if (onColorChange) {
      onColorChange(nextColor);
      return;
    }

    setInternalColor(nextColor);
    if (size && !isSizeAvailableForColor(product.variants, nextColor, size)) {
      setInternalSize(null);
      setInternalSizeUnavailable(true);
    } else {
      setInternalSizeUnavailable(false);
    }
  };

  const handleSizeChange = (nextSize: string) => {
    if (disabledSizes.has(nextSize)) return;

    if (onSizeChange) {
      onSizeChange(nextSize);
      return;
    }

    setInternalSize(nextSize);
    setInternalSizeUnavailable(false);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <span className="text-3xl font-bold text-loly-sky">
          {price} {t('egp')}
        </span>
        {price < product.basePrice && (
          <span className="text-xl text-gray-300 line-through">
            {product.basePrice} {t('egp')}
          </span>
        )}
      </div>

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

      {variant && (
        <p
          className={`flex items-center gap-2 font-bold text-xs uppercase ${
            variant.isInStock ? 'text-green-500' : 'text-red-500'
          }`}
        >
          {variant.isInStock ? (
            <>
              <FaCheckCircle />{' '}
              {t('stockCountRemaining', { count: variant.stockQuantity })}
            </>
          ) : (
            <>
              <FaExclamationTriangle /> {t('outOfStock')}
            </>
          )}
        </p>
      )}

      <button
        type="button"
        disabled={!variant?.id || !variant.isInStock || addToCart.isPending}
        onClick={() =>
          variant?.id &&
          addToCart.mutate({
            itemType: 1,
            productId: product.id,
            variantId: variant.id,
            packageOfferId: null,
            quantity: 1,
          })
        }
        className="w-full flex items-center justify-center gap-3 py-5 rounded-[2rem] font-bold text-lg bg-gray-900 text-white hover:bg-loly-sky disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed transition-colors"
      >
        {t('addToCart')}
        <FaShoppingCart />
      </button>
    </div>
  );
}

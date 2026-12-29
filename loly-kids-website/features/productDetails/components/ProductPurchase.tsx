'use client';

import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { FaShoppingCart, FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa';
import OptionPicker from './OptionPicker';
import { ProductDetails, ProductVariant } from '../product.types';
import { useAddToCart } from '../../cart/hooks/useAddToCart';

const unique = (values: (string | null)[]) => [...new Set(values.filter((v): v is string => !!v))];

export function resolveVariantSelection(
  variants: ProductVariant[],
  size: string,
  color: string
) {
  const sizes = unique(variants.map((v) => v.size));
  const activeSize = sizes.length === 1 ? sizes[0] : size;

  const sizeVariants = variants.filter((v) => !sizes.length || v.size === activeSize);
  const colors = unique(sizeVariants.map((v) => v.color));
  const activeColor = colors.length === 1 ? colors[0] : color;

  const variant = sizeVariants.find((v) => !colors.length || v.color === activeColor);

  return { sizes, activeSize, colors, activeColor, variant };
}

export default function ProductPurchase({
  product,
  size: controlledSize,
  color: controlledColor,
  onSizeChange,
  onColorChange,
}: {
  product: ProductDetails;
  size?: string;
  color?: string;
  onSizeChange?: (value: string) => void;
  onColorChange?: (value: string) => void;
}) {
  const t = useTranslations("ProductDetails");
  const addToCart = useAddToCart();

  const [internalSize, setInternalSize] = useState('');
  const [internalColor, setInternalColor] = useState('');

  const size = controlledSize ?? internalSize;
  const color = controlledColor ?? internalColor;

  const { sizes, activeSize, colors, activeColor, variant } = resolveVariantSelection(
    product.variants,
    size,
    color
  );
  const price = variant?.effectivePrice ?? product.basePrice;

  const handleSizeChange = (value: string) => {
    if (onSizeChange) {
      onSizeChange(value);
    } else {
      setInternalSize(value);
      setInternalColor('');
    }
  };

  const handleColorChange = (value: string) => {
    if (onColorChange) {
      onColorChange(value);
    } else {
      setInternalColor(value);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <span className="text-3xl font-bold text-loly-sky">{price} {t("egp")}</span>
        {price < product.basePrice && (
          <span className="text-xl text-gray-300 line-through">{product.basePrice} {t("egp")}</span>
        )}
      </div>

      <OptionPicker label={t("selectSize")} options={sizes} value={activeSize}
        onChange={handleSizeChange} />
      <OptionPicker label={t("selectColor")} options={colors} value={activeColor} onChange={handleColorChange} />

      {variant && (
        <p className={`flex items-center gap-2 font-bold text-xs uppercase ${variant.isInStock ? 'text-green-500' : 'text-red-500'}`}>
          {variant.isInStock
            ? <><FaCheckCircle /> {t("stockCountRemaining", { count: variant.stockQuantity })}</>
            : <><FaExclamationTriangle /> {t("outOfStock")}</>}
        </p>
      )}

      {/* connect to the cart module later */}
      <button type="button"  disabled={!variant?.isInStock || addToCart.isPending}
  onClick={() => variant && addToCart.mutate({
    itemType: 1, productId: product.id, variantId: variant.id, packageOfferId: null, quantity: 1,
  })}
        className="w-full flex items-center justify-center gap-3 py-5 rounded-[2rem] font-bold text-lg bg-gray-900 text-white hover:bg-loly-sky disabled:bg-gray-100 disabled:text-gray-400 disabled:cursor-not-allowed">
        {t("addToCart")}<FaShoppingCart />
      </button>
    </div>
  );
}
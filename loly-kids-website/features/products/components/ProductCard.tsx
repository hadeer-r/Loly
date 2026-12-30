
import { useTranslations } from 'next-intl';
// features/products/components/ProductCard.tsx
import Image from 'next/image';
import { Link } from '../../../i18n/navigation';
import { APIURL } from '../../../constant/api';
import type { Product } from '../products.types';
import { useAddToCart } from '../../cart/hooks/useAddToCart';

export default function ProductCard({ product }: { product: Product }) {
  const t = useTranslations("Products");
  const { id, name, basePrice, minEffectivePrice: min, maxEffectivePrice: max, activeOffer,minDiscountedPrice,maxDiscountedPrice } = product;
  const hasProductDiscountOffer = activeOffer?.type === 'ProductDiscount';
  const href = `/products/${id}`;
  const addToCart = useAddToCart();
   console.log("product",product)

  return (
    <div className="group relative bg-white rounded-[2.5rem] border border-gray-100 p-4 hover:shadow-2xl transition-all font-serif">
      {( hasProductDiscountOffer) && (
        <div className="absolute top-6 start-6 z-10 flex flex-wrap items-center gap-1.5">
         
          {hasProductDiscountOffer && (
            <span className="bg-loly-rose text-white text-[10px] font-bold px-3 py-1 rounded-full">{t("offer")}</span>
          )}
        </div>
      )}
      <Link href={href} className="block relative aspect-square rounded-2xl overflow-hidden bg-gray-50 mb-4">
        {product.primaryImageCardUrl && (
          <Image
            src={new URL(product.primaryImageCardUrl, APIURL).toString()}
            alt={name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            className="object-cover group-hover:scale-110 transition-transform duration-700"
          />
        )}
      </Link>
      <div className="px-2">
        <h3 className="font-bold text-gray-800 text-lg">{name}</h3>
        {!product.isInStock && <p className="text-xs text-red-500">{t("outOfStock")}</p>}
        <div className="flex items-center justify-between mt-4">
          <div className="flex flex-col">
  {hasProductDiscountOffer ? (
    <>
      {/* Original price before offer discount */}
      <span className="text-xs text-gray-400 line-through">
        {min < max && `${t('from')} `}
        {min} {t('egp')}
      </span>

      {/* Discounted price */}
      <span className="text-xl font-bold text-loly-sky">
        {minDiscountedPrice !== null && maxDiscountedPrice !== null &&
          (minDiscountedPrice < maxDiscountedPrice && `${t('from')} `)}
        {minDiscountedPrice} {t('egp')}
      </span>
    </>
  ) : (
    <span className="text-xl font-bold text-loly-sky">
      {min < max && `${t('from')} `}
      {min} {t('egp')}
    </span>
  )}
</div>
         
        </div>
        <Link href={href} className="mt-6 block text-center py-2.5 text-xs font-bold text-gray-400 border border-gray-100 rounded-xl uppercase tracking-widest hover:bg-gray-50">
          {t("showDetails")}</Link>
      </div>
    </div>
  );
}

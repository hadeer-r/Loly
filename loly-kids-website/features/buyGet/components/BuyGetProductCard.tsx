import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { Gift } from 'lucide-react';
import { APIURL } from '../../../constant/api';
import { Link } from '../../../i18n/navigation';
import type { BuyGetProduct } from '../buyGet.types';

export default async function BuyGetProductCard({ product }: { product: BuyGetProduct }) {
  const t = await getTranslations('BuyGetDetails');
  const productHref = `/products/${encodeURIComponent(product.productId)}`;

  return (
    <article className="flex flex-col rounded-[2rem] border border-gray-100 bg-white p-4 text-start transition-shadow hover:shadow-xl">
      <div className="relative mb-4 aspect-square overflow-hidden rounded-2xl bg-gray-50">
        {product.imageUrl ? (
          <Image
            src={new URL(product.imageUrl, APIURL).toString()}
            alt={product.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-gray-300">
            <Gift size={36} />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 px-1">
        <h3 className="font-serif text-lg font-bold text-gray-800">{product.name}</h3>
        <p className="text-lg font-bold text-loly-sky">
          {product.price} {t('egp')}
        </p>

        <div className="mt-auto pt-4">
          <Link
            href={productHref}
            className="block rounded-xl border border-gray-100 py-2.5 text-center text-xs font-bold uppercase tracking-widest text-gray-600 transition hover:border-loly-sky hover:bg-loly-sky/5 hover:text-loly-sky"
          >
            {t('preview')}
          </Link>
        </div>
      </div>
    </article>
  );
}

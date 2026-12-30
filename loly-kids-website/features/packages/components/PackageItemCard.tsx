import Image from 'next/image';
import { getTranslations } from 'next-intl/server';
import { Package as PackageIcon } from 'lucide-react';
import { APIURL } from '../../../constant/api';
import { Link } from '../../../i18n/navigation';
import type { PackageItem } from '../packages.types';

export default async function PackageItemCard({ item }: { item: PackageItem }) {
  const t = await getTranslations('PackageDetails');
  const productHref = `/products/${encodeURIComponent(item.productId)}`;
  console.log("pck",item)
  return (
    <article className="flex flex-col rounded-4xl border border-gray-100 bg-white p-4 text-start transition-shadow hover:shadow-xl">
      <div className="relative mb-4 aspect-square overflow-hidden rounded-2xl bg-gray-50">
        {item.primaryImageCardUrl ? (
          <Image
            src={new URL(item.primaryImageCardUrl, APIURL).toString()}
            alt={item.productName}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-gray-300">
            <PackageIcon size={36} />
          </div>
        )}
      </div>

      <div className="flex flex-1 flex-col gap-2 px-1">
        <h3 className="font-serif text-lg font-bold text-gray-800"> {item.productName}</h3>
        {item.variantSize &&<h3 className="font-serif text-lg font-bold text-gray-800">  {t("size")} : {item.variantSize}</h3>}
        { item.variantColor && <h3> {t("color")} : { item.variantColor}</h3>}
        <p className="text-sm font-semibold text-gray-500">
          {t('itemQuantity', { count: item.quantity })}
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

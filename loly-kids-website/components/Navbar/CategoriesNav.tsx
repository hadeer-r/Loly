import { useTranslations } from 'next-intl';
import { Link } from '../../i18n/navigation';

interface Category {
  id: string;
  name: string;
  slug: string;
}

interface CategoriesNavProps {
  categories: Category[];
}

export default function CategoriesNav({ categories }: CategoriesNavProps) {
  const t = useTranslations('Navbar');

  if (!categories.length) return null;

  return (
    <div
      aria-label={t('categoriesNavigation')}
      className="hidden md:block border-t border-border-subtle/80 bg-surface-page/80"
    >
      <div className="mx-auto max-w-7xl overflow-x-auto no-scrollbar px-4 sm:px-6">
        <ul className="flex items-center justify-center gap-2 py-2 whitespace-nowrap">
          {categories.map((category) => (
            <li key={category.id}>
              <Link
                href={`/products/?categoryId=${category.id}`}
                className="inline-flex min-h-8 items-center rounded-full px-3.5 py-1 text-xs lg:text-[13px] font-medium capitalize text-ink-secondary transition-colors hover:bg-brand-primary-soft hover:text-brand-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
              >
                {category.name}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

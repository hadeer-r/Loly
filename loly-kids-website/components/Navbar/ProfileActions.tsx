import { useTranslations } from 'next-intl';
import { Link } from '../../i18n/navigation';
import { Bell, ShoppingBag, User } from 'lucide-react';

interface ProfileActionsProps {
  isAuthenticated: boolean;
  cartCount: number;
}

const actionLinkClasses =
  'relative inline-flex h-11 w-11 items-center justify-center rounded-xl text-ink-secondary transition-colors ' +
  'hover:bg-brand-primary-soft/80 hover:text-brand-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary';

export default function ProfileActions({
  isAuthenticated,
  cartCount,
}: ProfileActionsProps) {
  const t = useTranslations('Navbar');

  return (
    <div className="flex items-center gap-0.5 sm:gap-1">
      {isAuthenticated && (
        <Link
          href="/profile"
          aria-label={t('profile')}
          className={actionLinkClasses}
        >
          <User className="h-5 w-5" aria-hidden="true" />
        </Link>
      )}

      <Link
        href="/cart"
        aria-label={t('shoppingCart')}
        className={actionLinkClasses}
      >
        <ShoppingBag className="h-5 w-5" aria-hidden="true" />
        <span className="absolute top-1.5 end-1.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-brand-primary px-1 text-[10px] font-bold leading-none text-white ring-2 ring-surface-card">
          {cartCount}
        </span>
      </Link>

      <Link
        href="/userreview"
        aria-label={t('notifications')}
        className={actionLinkClasses}
      >
        <Bell className="h-5 w-5" aria-hidden="true" />
      </Link>
    </div>
  );
}

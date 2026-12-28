'use client';

import { useTranslations } from 'next-intl';
import { useCallback, useRef, useState } from 'react';
import { Menu } from 'lucide-react';
import { Link } from '../i18n/navigation';
import TopBar from './Navbar/TopBar';
import ProfileActions from './Navbar/ProfileActions';
import CenterLinks from './Navbar/CenterLinks';
import AuthActions from './Navbar/AuthActions';
import CategoriesNav from './Navbar/CategoriesNav';
import MobileMenu from './Navbar/MobileMenu';
import LolyLogo from './LolyLogo';
import { useCart } from '../features/cart/hooks/useCart';

interface Category {
  id: string;
  name: string;
  slug: string;
}

interface NavbarProps {
  isAuthenticated?: boolean;
  categories?: Category[];
}

export default function Navbar({
  isAuthenticated = false,
  categories = [],
}: NavbarProps) {
  const t = useTranslations('Navbar');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const menuTriggerRef = useRef<HTMLButtonElement>(null);
  const { data: cart } = useCart();

  const closeMobileMenu = useCallback(() => {
    setIsMobileMenuOpen(false);
  }, []);

  return (
    <>
      <header className="sticky top-0 z-40 w-full border-b border-border-subtle bg-surface-card/95 backdrop-blur-md font-sans">
        <TopBar />

        <nav
          aria-label={t('mainNavigation')}
          className="mx-auto flex h-16 md:h-[72px] max-w-7xl items-center justify-between gap-1.5 sm:gap-3 px-3 sm:px-6"
        >
          {/* Start: Mobile Menu Trigger + Brand Logo */}
          <div className="flex items-center gap-1.5 sm:gap-3 min-w-0">
            <button
              ref={menuTriggerRef}
              type="button"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label={t('openMenu')}
              aria-expanded={isMobileMenuOpen}
              aria-controls="loly-mobile-menu"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl text-ink-primary transition-colors hover:bg-surface-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary md:hidden"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>

            <Link
              href="/"
              className="shrink-0 rounded-xl py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
            >
              <LolyLogo size="xs" showWordmark priority />
            </Link>
          </div>

          {/* Center: Desktop Primary Navigation */}
          <CenterLinks />

          {/* End: Customer Actions & Authentication */}
          <div className="flex items-center gap-1.5 lg:gap-3">
            <ProfileActions
              isAuthenticated={isAuthenticated}
              cartCount={cart?.totalItemsCount ?? 0}
            />

            <span
              aria-hidden="true"
              className="hidden md:block h-5 w-px bg-border-subtle"
            />

            <AuthActions isAuthenticated={isAuthenticated} />
          </div>
        </nav>

        <CategoriesNav categories={categories} />
      </header>

      <MobileMenu
        isOpen={isMobileMenuOpen}
        onClose={closeMobileMenu}
        isAuthenticated={isAuthenticated}
        categories={categories}
        triggerRef={menuTriggerRef}
      />
    </>
  );
}

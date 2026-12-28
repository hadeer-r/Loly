'use client';

import { useEffect, useRef, type RefObject } from 'react';
import { useTranslations } from 'next-intl';
import { Link, usePathname } from '../../i18n/navigation';
import { ChevronRight, LogOut, X } from 'lucide-react';
import { useLogout } from '../../features/Auth/hooks/useLogOut';
import { translateMessage } from '../../i18n/translate-message';
import LolyLogo from '../LolyLogo';
import { Button, ButtonLink } from '../ui/Button';

interface Category {
  id: string;
  name: string;
  slug: string;
}

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  isAuthenticated: boolean;
  categories: Category[];
  triggerRef?: RefObject<HTMLElement | null>;
}

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Products', href: '/clothes' },
  { name: 'About', href: '/about' },
  { name: 'Contact Us', href: '/contact' },
];

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  return Array.from(
    container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
  ).filter(
    (element) =>
      !element.hasAttribute('disabled') &&
      element.getAttribute('aria-hidden') !== 'true' &&
      element.getClientRects().length > 0,
  );
}

export default function MobileMenu({
  isOpen,
  onClose,
  isAuthenticated,
  categories,
  triggerRef,
}: MobileMenuProps) {
  const t = useTranslations('Navbar');
  const pathname = usePathname();
  const { mutate, isPending } = useLogout();
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);

  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!isOpen) return;

    const previouslyFocused =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key !== 'Tab' || !drawerRef.current) return;

      const focusable = getFocusableElements(drawerRef.current);
      if (focusable.length === 0) {
        event.preventDefault();
        drawerRef.current.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      const active =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;
      const isInsideDrawer = active ? drawerRef.current.contains(active) : false;

      if (event.shiftKey) {
        if (
          !isInsideDrawer ||
          active === drawerRef.current ||
          active === first
        ) {
          event.preventDefault();
          last.focus();
        }
      } else if (!isInsideDrawer || active === last) {
        event.preventDefault();
        first.focus();
      }
    };

    const desktopMediaQuery = window.matchMedia('(min-width: 768px)');
    const handleBreakpointChange = (event: MediaQueryListEvent) => {
      if (event.matches) {
        onCloseRef.current();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    desktopMediaQuery.addEventListener('change', handleBreakpointChange);

    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      desktopMediaQuery.removeEventListener('change', handleBreakpointChange);

      const returnTarget = triggerRef?.current ?? previouslyFocused;
      if (
        returnTarget &&
        returnTarget.isConnected &&
        returnTarget.getClientRects().length > 0
      ) {
        returnTarget.focus();
      }
    };
  }, [isOpen, triggerRef]);

  if (!isOpen) return null;

  const handleLogout = () => {
    mutate(undefined, {
      onSuccess: () => {
        onClose();
      },
    });
  };

  return (
    <div
      id="loly-mobile-menu"
      role="dialog"
      aria-modal="true"
      aria-label={t('lolyKidsMenu')}
      className="fixed inset-0 z-50 md:hidden"
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-ink-primary/45 backdrop-blur-xs transition-opacity"
        onClick={onClose}
      />

      {/* Drawer */}
      <div
        ref={drawerRef}
        tabIndex={-1}
        className="absolute inset-y-0 start-0 flex h-full w-[min(85vw,320px)] flex-col bg-surface-card shadow-2xl border-e border-border-subtle focus:outline-none"
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-3 border-b border-border-subtle px-5 py-4">
          <Link
            href="/"
            onClick={onClose}
            className="rounded-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
          >
            <LolyLogo size="xs" showWordmark />
          </Link>

          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label={t('closeMenu')}
            className="inline-flex h-11 w-11 items-center justify-center rounded-xl text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {/* Authentication Actions */}
          <div className="mb-6">
            {!isAuthenticated ? (
              <div className="grid grid-cols-2 gap-2.5">
                <ButtonLink
                  href="/login"
                  onClick={onClose}
                  variant="outline"
                  size="md"
                  fullWidth
                >
                  {t('signIn')}
                </ButtonLink>

                <ButtonLink
                  href="/signup"
                  onClick={onClose}
                  variant="primary"
                  size="md"
                  fullWidth
                >
                  {t('signUp')}
                </ButtonLink>
              </div>
            ) : (
              <Button
                type="button"
                variant="outline"
                size="md"
                fullWidth
                onClick={handleLogout}
                isLoading={isPending}
                loadingText={t('loggingOut')}
                startIcon={
                  <LogOut
                    className="h-4 w-4 rtl:rotate-180"
                    aria-hidden="true"
                  />
                }
              >
                {t('logout')}
              </Button>
            )}
          </div>

          {/* Main Links */}
          <nav aria-label={t('mainNavigation')}>
            <ul className="space-y-1 text-start">
              {navLinks.map((link) => {
                const isActive =
                  link.href === '/'
                    ? pathname === '/'
                    : pathname === link.href ||
                      pathname.startsWith(`${link.href}/`);

                return (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      onClick={onClose}
                      aria-current={isActive ? 'page' : undefined}
                      className={`flex min-h-11 items-center justify-between rounded-xl px-3.5 py-2.5 text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary ${
                        isActive
                          ? 'bg-brand-primary-soft font-semibold text-brand-primary'
                          : 'font-medium text-ink-primary hover:bg-surface-muted'
                      }`}
                    >
                      <span>{translateMessage(link.name, 'Navbar', t)}</span>
                      <ChevronRight
                        className="h-4 w-4 text-ink-muted rtl:rotate-180"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Categories */}
          {categories.length > 0 && (
            <div className="mt-6 border-t border-border-subtle pt-6 text-start">
              <p className="mb-2.5 px-3.5 text-xs font-semibold uppercase tracking-wider text-ink-muted">
                {t('shopCategories')}
              </p>

              <ul className="space-y-1">
                {categories.map((category) => (
                  <li key={category.id}>
                    <Link
                      href={`/clothes/?categoryId=${category.id}`}
                      onClick={onClose}
                      className="flex min-h-11 items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium capitalize text-ink-secondary transition-colors hover:bg-surface-muted hover:text-brand-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
                    >
                      <span>{category.name}</span>
                      <ChevronRight
                        className="h-4 w-4 text-ink-muted/70 rtl:rotate-180"
                        aria-hidden="true"
                      />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-border-subtle bg-surface-page px-5 py-3.5 text-center">
          <p className="text-xs text-ink-muted">{t('storeTagline')}</p>
        </div>
      </div>
    </div>
  );
}



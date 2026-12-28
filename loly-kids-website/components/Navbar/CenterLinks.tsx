'use client';

import { Link, usePathname } from '../../i18n/navigation';
import { useTranslations } from 'next-intl';
import { translateMessage } from '../../i18n/translate-message';

const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Products', href: '/products' },
  { name: 'About', href: '/about' },
  { name: 'Contact Us', href: '/contact' },
];

export default function CenterLinks() {
  const t = useTranslations('Navbar');
  const pathname = usePathname();

  return (
    <div className="hidden md:flex flex-1 items-center justify-center">
      <ul className="flex items-center gap-1 lg:gap-2">
        {navLinks.map((link) => {
          const isActive =
            link.href === '/'
              ? pathname === '/'
              : pathname === link.href || pathname.startsWith(`${link.href}/`);

          return (
            <li key={link.href}>
              <Link
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                className={`inline-flex min-h-10 items-center rounded-xl px-2.5 lg:px-4 py-2 text-sm lg:text-[15px] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary ${
                  isActive
                    ? 'bg-brand-primary-soft font-semibold text-brand-primary'
                    : 'font-medium text-ink-secondary hover:bg-surface-muted hover:text-ink-primary'
                }`}
              >
                {translateMessage(link.name, 'Navbar', t)}
              </Link>
            </li>
          );
        })}
      </ul>
    </div>
  );
}


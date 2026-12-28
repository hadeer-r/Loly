import { useTranslations } from 'next-intl';
import Image from 'next/image';

export type LolyLogoSize = 'xs' | 'sm' | 'md' | 'lg';

export interface LolyLogoProps {
  size?: LolyLogoSize;
  showWordmark?: boolean;
  priority?: boolean;
  className?: string;
}

const sizeClasses: Record<LolyLogoSize, string> = {
  xs: 'w-9 h-9 border-2',
  sm: 'w-11 h-11 border-2',
  md: 'w-24 h-24 sm:w-28 sm:h-28 border-3',
  lg: 'w-36 h-36 sm:w-40 sm:h-40 border-4',
};

const wordmarkClasses: Record<LolyLogoSize, string> = {
  xs: 'text-base',
  sm: 'text-lg',
  md: 'text-xl',
  lg: 'text-2xl',
};

export const LolyLogo = ({
  size = 'md',
  showWordmark = false,
  priority = false,
  className,
}: LolyLogoProps = {}) => {
  const t = useTranslations('LolyLogo');

  const wrapperDefault = showWordmark
    ? 'inline-flex items-center gap-2.5'
    : 'relative flex justify-center items-center mb-5';

  return (
    <div className={className ? `${wrapperDefault} ${className}` : wrapperDefault}>
      <div
        className={`${sizeClasses[size]} relative shrink-0 rounded-full overflow-hidden border-white ring-2 ring-brand-primary-soft shadow-card bg-white`}
      >
        <Image
          src="/logo.jpg"
          alt={t('lolyKidsLogo')}
          width={400}
          height={400}
          priority={priority}
          className="w-full h-full object-cover object-center scale-110"
        />
      </div>

      {showWordmark && (
        <span
          className={`${wordmarkClasses[size]} font-display font-bold tracking-tight text-ink-primary whitespace-nowrap`}
        >
          Loly <span className="text-brand-primary">Kids</span>
        </span>
      )}
    </div>
  );
};

export default LolyLogo;

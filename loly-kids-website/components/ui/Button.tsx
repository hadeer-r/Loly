import { forwardRef, type ComponentProps, type ComponentPropsWithoutRef, type ReactNode } from 'react';
import { Link } from '../../i18n/navigation';

export type ButtonVariant = 'primary' | 'secondary' | 'outline' | 'soft' | 'ghost' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg' | 'icon';

export interface ButtonStyleOptions {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
}

const baseClasses =
  'inline-flex items-center justify-center font-sans font-semibold transition-all duration-200 select-none ' +
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 ' +
  'disabled:pointer-events-none disabled:opacity-50 active:scale-[0.99]';

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-brand-primary text-white shadow-soft hover:bg-brand-primary-hover focus-visible:ring-brand-primary',
  secondary:
    'bg-brand-secondary text-white shadow-xs hover:bg-brand-secondary-hover focus-visible:ring-brand-secondary',
  outline:
    'border border-border-default bg-surface-card text-ink-primary hover:border-brand-primary/40 hover:bg-brand-primary-soft/60 hover:text-brand-primary focus-visible:ring-brand-primary',
  soft:
    'bg-brand-primary-soft text-brand-primary hover:bg-loly-pink/25 focus-visible:ring-brand-primary',
  ghost:
    'bg-transparent text-ink-secondary hover:bg-surface-muted hover:text-ink-primary focus-visible:ring-brand-primary',
  danger:
    'bg-status-danger text-white shadow-xs hover:opacity-90 focus-visible:ring-status-danger',
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: 'min-h-9 px-3.5 py-1.5 text-xs gap-1.5 rounded-lg',
  md: 'min-h-11 px-5 py-2.5 text-sm gap-2 rounded-xl',
  lg: 'min-h-12 px-7 py-3.5 text-base gap-2.5 rounded-xl',
  icon: 'h-10 w-10 p-0 rounded-xl shrink-0',
};

export function getButtonClasses({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className,
}: ButtonStyleOptions = {}): string {
  return [
    baseClasses,
    variantClasses[variant],
    sizeClasses[size],
    fullWidth ? 'w-full' : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');
}

function ButtonSpinner() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className="h-4 w-4 shrink-0 animate-spin"
    >
      <circle
        cx="12"
        cy="12"
        r="9"
        stroke="currentColor"
        strokeWidth="2.5"
        className="opacity-25"
      />
      <path
        d="M21 12a9 9 0 0 0-9-9"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export interface ButtonProps extends ComponentPropsWithoutRef<'button'>, ButtonStyleOptions {
  isLoading?: boolean;
  loadingText?: ReactNode;
  startIcon?: ReactNode;
  endIcon?: ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(function Button(
  {
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    isLoading = false,
    loadingText,
    startIcon,
    endIcon,
    disabled,
    className,
    children,
    ...props
  },
  ref,
) {
  const isDisabled = Boolean(disabled || isLoading);

  return (
    <button
      ref={ref}
      disabled={isDisabled}
      aria-busy={isLoading || undefined}
      className={getButtonClasses({ variant, size, fullWidth, className })}
      {...props}
    >
      {isLoading ? (
        <ButtonSpinner />
      ) : (
        startIcon && <span className="inline-flex shrink-0 items-center">{startIcon}</span>
      )}
      {isLoading && loadingText !== undefined ? loadingText : children}
      {!isLoading && endIcon && (
        <span className="inline-flex shrink-0 items-center">{endIcon}</span>
      )}
    </button>
  );
});

export type ButtonLinkProps = ComponentProps<typeof Link> &
  ButtonStyleOptions & {
    startIcon?: ReactNode;
    endIcon?: ReactNode;
  };

/**
 * Localized Link styled as a button without nesting interactive <button> inside <a>.
 */
export function ButtonLink({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  startIcon,
  endIcon,
  className,
  children,
  ...props
}: ButtonLinkProps) {
  return (
    <Link
      className={getButtonClasses({ variant, size, fullWidth, className })}
      {...props}
    >
      {startIcon && <span className="inline-flex shrink-0 items-center">{startIcon}</span>}
      {children}
      {endIcon && <span className="inline-flex shrink-0 items-center">{endIcon}</span>}
    </Link>
  );
}

export default Button;

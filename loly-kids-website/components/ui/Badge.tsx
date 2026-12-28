import type { ComponentPropsWithoutRef, ReactNode } from 'react';

export type BadgeVariant =
  | 'primary'
  | 'secondary'
  | 'sage'
  | 'neutral'
  | 'success'
  | 'warning'
  | 'danger'
  | 'sale';

export type BadgeSize = 'sm' | 'md';

export interface BadgeProps extends ComponentPropsWithoutRef<'span'> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  icon?: ReactNode;
}

const variantClasses: Record<BadgeVariant, string> = {
  primary: 'bg-brand-primary-soft text-brand-primary border border-loly-pink/30',
  secondary: 'bg-brand-secondary-soft text-brand-secondary border border-loly-sky/25',
  sage: 'bg-brand-sage-soft text-brand-sage border border-loly-green/30',
  neutral: 'bg-surface-muted text-ink-secondary border border-border-subtle',
  success: 'bg-status-success-bg text-status-success border border-status-success/20',
  warning: 'bg-status-warning-bg text-status-warning border border-status-warning/20',
  danger: 'bg-status-danger-bg text-status-danger border border-status-danger/20',
  sale: 'bg-brand-primary text-white shadow-xs',
};

const sizeClasses: Record<BadgeSize, string> = {
  sm: 'px-2.5 py-0.5 text-[11px] gap-1',
  md: 'px-3 py-1 text-xs gap-1.5',
};

export function Badge({
  variant = 'neutral',
  size = 'md',
  icon,
  className,
  children,
  ...props
}: BadgeProps) {
  return (
    <span
      className={[
        'inline-flex items-center rounded-full font-sans font-semibold leading-none whitespace-nowrap',
        variantClasses[variant],
        sizeClasses[size],
        className ?? '',
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {icon && <span className="inline-flex shrink-0 items-center">{icon}</span>}
      {children}
    </span>
  );
}

export default Badge;

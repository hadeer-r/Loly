import { forwardRef, type ComponentPropsWithoutRef } from 'react';

export type CardVariant = 'elevated' | 'outlined' | 'muted' | 'warm';
export type CardPadding = 'none' | 'sm' | 'md' | 'lg';

export interface CardProps extends ComponentPropsWithoutRef<'div'> {
  variant?: CardVariant;
  padding?: CardPadding;
  interactive?: boolean;
}

const variantClasses: Record<CardVariant, string> = {
  elevated: 'bg-surface-card border border-border-subtle shadow-card',
  outlined: 'bg-surface-card border border-border-default',
  muted: 'bg-surface-muted border border-border-subtle/80',
  warm: 'bg-surface-elevated border border-loly-pink/25 shadow-card',
};

const paddingClasses: Record<CardPadding, string> = {
  none: '',
  sm: 'p-4',
  md: 'p-5 sm:p-6',
  lg: 'p-6 sm:p-8',
};

export const Card = forwardRef<HTMLDivElement, CardProps>(function Card(
  {
    variant = 'elevated',
    padding = 'md',
    interactive = false,
    className,
    children,
    ...props
  },
  ref,
) {
  return (
    <div
      ref={ref}
      className={[
        'rounded-2xl text-start',
        variantClasses[variant],
        paddingClasses[padding],
        interactive
          ? 'transition-all duration-200 hover:shadow-card-hover hover:border-border-default'
          : '',
        className ?? '',
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    >
      {children}
    </div>
  );
});

export function CardHeader({
  className,
  ...props
}: ComponentPropsWithoutRef<'div'>) {
  return (
    <div
      className={['mb-4 flex flex-col gap-1 text-start', className ?? '']
        .filter(Boolean)
        .join(' ')}
      {...props}
    />
  );
}

export function CardTitle({
  className,
  ...props
}: ComponentPropsWithoutRef<'h3'>) {
  return (
    <h3
      className={[
        'font-display text-lg font-bold tracking-tight text-ink-primary sm:text-xl',
        className ?? '',
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    />
  );
}

export function CardDescription({
  className,
  ...props
}: ComponentPropsWithoutRef<'p'>) {
  return (
    <p
      className={['text-sm text-ink-muted leading-relaxed', className ?? '']
        .filter(Boolean)
        .join(' ')}
      {...props}
    />
  );
}

export function CardContent({
  className,
  ...props
}: ComponentPropsWithoutRef<'div'>) {
  return <div className={className} {...props} />;
}

export function CardFooter({
  className,
  ...props
}: ComponentPropsWithoutRef<'div'>) {
  return (
    <div
      className={[
        'mt-6 flex items-center justify-between gap-3 border-t border-border-subtle pt-4',
        className ?? '',
      ]
        .filter(Boolean)
        .join(' ')}
      {...props}
    />
  );
}

export default Card;

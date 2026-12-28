import type { ComponentPropsWithoutRef, ReactNode } from 'react';
import { Button } from './Button';

export type SpinnerSize = 'sm' | 'md' | 'lg';

const spinnerSizes: Record<SpinnerSize, string> = {
  sm: 'h-4 w-4',
  md: 'h-7 w-7',
  lg: 'h-10 w-10',
};

export function Spinner({
  size = 'md',
  className,
}: {
  size?: SpinnerSize;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      className={[
        spinnerSizes[size],
        'animate-spin text-brand-primary',
        className ?? '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <circle
        cx="12"
        cy="12"
        r="9"
        stroke="currentColor"
        strokeWidth="2.5"
        className="opacity-20"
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

export function Skeleton({
  className,
  ...props
}: ComponentPropsWithoutRef<'div'>) {
  return (
    <div
      aria-hidden="true"
      className={['animate-pulse rounded-xl bg-surface-muted', className ?? '']
        .filter(Boolean)
        .join(' ')}
      {...props}
    />
  );
}

export interface LoadingStateProps {
  label?: ReactNode;
  size?: SpinnerSize;
  className?: string;
}

export function LoadingState({
  label,
  size = 'md',
  className,
}: LoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={[
        'flex flex-col items-center justify-center gap-3 rounded-2xl py-14 px-6 text-center',
        className ?? '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <Spinner size={size} />
      {label && <p className="text-sm font-medium text-ink-muted">{label}</p>}
    </div>
  );
}

export interface EmptyStateProps {
  icon?: ReactNode;
  title?: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
  className?: string;
}

export function EmptyState({
  icon,
  title,
  description,
  action,
  className,
}: EmptyStateProps) {
  return (
    <div
      className={[
        'flex flex-col items-center justify-center rounded-2xl border border-border-subtle bg-surface-muted/60 px-6 py-14 text-center',
        className ?? '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      {icon && (
        <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-primary-soft text-brand-primary shadow-xs">
          {icon}
        </div>
      )}
      {title && (
        <h3 className="font-display text-lg font-bold text-ink-primary">
          {title}
        </h3>
      )}
      {description && (
        <p className="mt-1.5 max-w-md text-sm leading-relaxed text-ink-muted">
          {description}
        </p>
      )}
      {action && <div className="mt-6">{action}</div>}
    </div>
  );
}

export interface ErrorStateProps {
  title?: ReactNode;
  message: ReactNode;
  onRetry?: () => void;
  retryLabel?: ReactNode;
  action?: ReactNode;
  className?: string;
}

export function ErrorState({
  title,
  message,
  onRetry,
  retryLabel,
  action,
  className,
}: ErrorStateProps) {
  return (
    <div
      role="alert"
      className={[
        'flex flex-col items-center justify-center rounded-2xl border border-status-danger/20 bg-status-danger-bg/60 px-6 py-10 text-center',
        className ?? '',
      ]
        .filter(Boolean)
        .join(' ')}
    >
      <div
        aria-hidden="true"
        className="mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-status-danger/10 text-status-danger"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-6 w-6">
          <circle cx="12" cy="12" r="9" />
          <path d="M12 8v4.5M12 16h.01" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
      {title && (
        <h3 className="font-display text-base font-bold text-ink-primary">
          {title}
        </h3>
      )}
      <p className="mt-1 max-w-md text-sm text-ink-secondary">{message}</p>
      {(action || (onRetry && retryLabel)) && (
        <div className="mt-5">
          {action ?? (
            <Button type="button" variant="outline" size="sm" onClick={onRetry}>
              {retryLabel}
            </Button>
          )}
        </div>
      )}
    </div>
  );
}

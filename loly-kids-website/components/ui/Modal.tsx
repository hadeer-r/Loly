'use client';

import type { ReactNode } from 'react';
import {
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  type DialogProps,
} from '@mui/material';
import { X } from 'lucide-react';
import { useLocale } from 'next-intl';

export interface ModalProps extends Omit<DialogProps, 'title'> {
  title?: ReactNode;
  description?: ReactNode;
  footer?: ReactNode;
  closeLabel?: string;
  hideCloseButton?: boolean;
}

/**
 * Storefront-themed wrapper around @mui/material Dialog.
 * Preserves full MUI Dialog behavior (focus management, backdrop click, Escape key, portal)
 * while enforcing RTL/LTR direction, Readex Pro typography, and consistent card surfaces.
 */
export function Modal({
  title,
  description,
  footer,
  closeLabel = 'Close',
  hideCloseButton = false,
  onClose,
  dir,
  maxWidth = 'sm',
  fullWidth = true,
  slotProps,
  children,
  ...props
}: ModalProps) {
  const locale = useLocale();
  const resolvedDir = dir ?? (locale === 'ar' ? 'rtl' : 'ltr');

  return (
    <Dialog
      dir={resolvedDir}
      onClose={onClose}
      maxWidth={maxWidth}
      fullWidth={fullWidth}
      slotProps={{
        ...slotProps,
        backdrop: {
          sx: {
            backgroundColor: 'rgb(31 36 33 / 0.45)',
            backdropFilter: 'blur(3px)',
          },
          ...(typeof slotProps?.backdrop === 'object' ? slotProps.backdrop : {}),
        },
        paper: {
          sx: {
            borderRadius: '1rem',
            border: '1px solid var(--color-border-subtle)',
            boxShadow: 'var(--shadow-card-hover)',
            fontFamily: 'var(--font-sans)',
            backgroundImage: 'none',
            overflow: 'hidden',
          },
          ...(typeof slotProps?.paper === 'object' ? slotProps.paper : {}),
        },
      }}
      {...props}
    >
      {(title || (!hideCloseButton && onClose)) && (
        <ModalHeader
          onClose={
            !hideCloseButton && onClose
              ? () => onClose({}, 'escapeKeyDown')
              : undefined
          }
          closeLabel={closeLabel}
          description={description}
        >
          {title}
        </ModalHeader>
      )}

      {children ? <ModalBody>{children}</ModalBody> : null}

      {footer ? <ModalFooter>{footer}</ModalFooter> : null}
    </Dialog>
  );
}

export function ModalHeader({
  children,
  description,
  onClose,
  closeLabel = 'Close',
}: {
  children?: ReactNode;
  description?: ReactNode;
  onClose?: () => void;
  closeLabel?: string;
}) {
  return (
    <DialogTitle
      component="div"
      sx={{
        p: { xs: 2.5, sm: 3 },
        pb: 2,
        fontFamily: 'var(--font-sans)',
        borderBottom: '1px solid var(--color-border-subtle)',
      }}
    >
      <div className="flex items-start justify-between gap-4 text-start">
        <div className="min-w-0 flex-1">
          {children && (
            <h2 className="font-display text-lg font-bold text-ink-primary sm:text-xl">
              {children}
            </h2>
          )}
          {description && (
            <p className="mt-1 text-sm font-normal text-ink-muted leading-relaxed">
              {description}
            </p>
          )}
        </div>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label={closeLabel}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-ink-muted transition-colors hover:bg-surface-muted hover:text-ink-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-primary"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>
    </DialogTitle>
  );
}

export function ModalBody({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <DialogContent
      sx={{
        p: { xs: 2.5, sm: 3 },
        fontFamily: 'var(--font-sans)',
      }}
      className={className ? `text-start ${className}` : 'text-start'}
    >
      {children}
    </DialogContent>
  );
}

export function ModalFooter({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <DialogActions
      sx={{
        px: { xs: 2.5, sm: 3 },
        py: 2,
        gap: 1,
        fontFamily: 'var(--font-sans)',
        borderTop: '1px solid var(--color-border-subtle)',
        backgroundColor: 'var(--color-surface-muted)',
      }}
      className={className}
    >
      {children}
    </DialogActions>
  );
}

export default Modal;

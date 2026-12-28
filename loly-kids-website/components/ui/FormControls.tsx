import {
  forwardRef,
  useId,
  type ComponentPropsWithoutRef,
  type ReactNode,
} from 'react';

export interface FormFieldProps {
  label?: ReactNode;
  htmlFor?: string;
  error?: string;
  errorId?: string;
  hint?: ReactNode;
  hintId?: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
}

export function FormField({
  label,
  htmlFor,
  error,
  errorId,
  hint,
  hintId,
  required,
  className,
  children,
}: FormFieldProps) {
  return (
    <div className={className ? `text-start ${className}` : 'text-start'}>
      {label && (
        <label
          htmlFor={htmlFor}
          className="mb-1.5 block text-sm font-medium text-ink-primary"
        >
          {label}
          {required && (
            <span aria-hidden="true" className="ms-1 text-status-danger">
              *
            </span>
          )}
        </label>
      )}
      {children}
      {hint && !error && (
        <p id={hintId} className="mt-1.5 text-xs text-ink-muted">
          {hint}
        </p>
      )}
      {error && (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 text-xs font-medium text-status-danger"
        >
          {error}
        </p>
      )}
    </div>
  );
}

const controlBaseClasses =
  'w-full rounded-xl border bg-surface-card text-sm text-ink-primary transition-colors duration-150 ' +
  'placeholder:text-ink-muted/75 focus:outline-none focus:ring-3 ' +
  'disabled:cursor-not-allowed disabled:bg-surface-muted disabled:text-ink-muted';

function getControlStateClasses(hasError: boolean): string {
  return hasError
    ? 'border-status-danger focus:border-status-danger focus:ring-status-danger/15'
    : 'border-border-default hover:border-border-strong focus:border-brand-primary focus:ring-brand-primary/15';
}

function mergeDescribedBy(...ids: Array<string | undefined>): string | undefined {
  const merged = ids.filter(Boolean).join(' ');
  return merged || undefined;
}

export interface InputProps extends ComponentPropsWithoutRef<'input'> {
  label?: ReactNode;
  error?: string;
  hint?: ReactNode;
  startAdornment?: ReactNode;
  endAdornment?: ReactNode;
  containerClassName?: string;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  {
    id,
    label,
    error,
    hint,
    startAdornment,
    endAdornment,
    containerClassName,
    className,
    required,
    'aria-invalid': ariaInvalid,
    'aria-describedby': ariaDescribedBy,
    ...props
  },
  ref,
) {
  const generatedId = useId();
  const inputId = id ?? generatedId;
  const errorId = error ? `${inputId}-error` : undefined;
  const hintId = hint && !error ? `${inputId}-hint` : undefined;
  const hasError = Boolean(error) || ariaInvalid === true || ariaInvalid === 'true';

  const inputElement = (
    <div className="relative">
      {startAdornment && (
        <span className="pointer-events-none absolute inset-y-0 start-3.5 flex items-center text-ink-muted">
          {startAdornment}
        </span>
      )}
      <input
        ref={ref}
        id={inputId}
        required={required}
        aria-invalid={hasError ? 'true' : ariaInvalid}
        aria-describedby={mergeDescribedBy(ariaDescribedBy, errorId, hintId)}
        className={[
          controlBaseClasses,
          'min-h-11 py-2.5 text-start',
          startAdornment ? 'ps-11' : 'ps-4',
          endAdornment ? 'pe-11' : 'pe-4',
          getControlStateClasses(hasError),
          className ?? '',
        ]
          .filter(Boolean)
          .join(' ')}
        {...props}
      />
      {endAdornment && (
        <span className="absolute inset-y-0 end-3.5 flex items-center text-ink-muted">
          {endAdornment}
        </span>
      )}
    </div>
  );

  if (!label && !error && !hint) {
    return containerClassName ? (
      <div className={containerClassName}>{inputElement}</div>
    ) : (
      inputElement
    );
  }

  return (
    <FormField
      label={label}
      htmlFor={inputId}
      error={error}
      errorId={errorId}
      hint={hint}
      hintId={hintId}
      required={required}
      className={containerClassName}
    >
      {inputElement}
    </FormField>
  );
});

export interface SelectProps extends ComponentPropsWithoutRef<'select'> {
  label?: ReactNode;
  error?: string;
  hint?: ReactNode;
  containerClassName?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  {
    id,
    label,
    error,
    hint,
    containerClassName,
    className,
    required,
    children,
    'aria-invalid': ariaInvalid,
    'aria-describedby': ariaDescribedBy,
    ...props
  },
  ref,
) {
  const generatedId = useId();
  const selectId = id ?? generatedId;
  const errorId = error ? `${selectId}-error` : undefined;
  const hintId = hint && !error ? `${selectId}-hint` : undefined;
  const hasError = Boolean(error) || ariaInvalid === true || ariaInvalid === 'true';

  const selectElement = (
    <div className="relative">
      <select
        ref={ref}
        id={selectId}
        required={required}
        aria-invalid={hasError ? 'true' : ariaInvalid}
        aria-describedby={mergeDescribedBy(ariaDescribedBy, errorId, hintId)}
        className={[
          controlBaseClasses,
          'min-h-11 appearance-none py-2.5 ps-4 pe-10 text-start',
          getControlStateClasses(hasError),
          className ?? '',
        ]
          .filter(Boolean)
          .join(' ')}
        {...props}
      >
        {children}
      </select>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 end-3.5 flex items-center text-ink-muted"
      >
        <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
          <path
            fillRule="evenodd"
            d="M5.22 8.22a.75.75 0 0 1 1.06 0L10 11.94l3.72-3.72a.75.75 0 1 1 1.06 1.06l-4.25 4.25a.75.75 0 0 1-1.06 0L5.22 9.28a.75.75 0 0 1 0-1.06Z"
            clipRule="evenodd"
          />
        </svg>
      </span>
    </div>
  );

  if (!label && !error && !hint) {
    return containerClassName ? (
      <div className={containerClassName}>{selectElement}</div>
    ) : (
      selectElement
    );
  }

  return (
    <FormField
      label={label}
      htmlFor={selectId}
      error={error}
      errorId={errorId}
      hint={hint}
      hintId={hintId}
      required={required}
      className={containerClassName}
    >
      {selectElement}
    </FormField>
  );
});

export interface TextareaProps extends ComponentPropsWithoutRef<'textarea'> {
  label?: ReactNode;
  error?: string;
  hint?: ReactNode;
  containerClassName?: string;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  function Textarea(
    {
      id,
      label,
      error,
      hint,
      containerClassName,
      className,
      required,
      rows = 4,
      'aria-invalid': ariaInvalid,
      'aria-describedby': ariaDescribedBy,
      ...props
    },
    ref,
  ) {
    const generatedId = useId();
    const textareaId = id ?? generatedId;
    const errorId = error ? `${textareaId}-error` : undefined;
    const hintId = hint && !error ? `${textareaId}-hint` : undefined;
    const hasError = Boolean(error) || ariaInvalid === true || ariaInvalid === 'true';

    const textareaElement = (
      <textarea
        ref={ref}
        id={textareaId}
        rows={rows}
        required={required}
        aria-invalid={hasError ? 'true' : ariaInvalid}
        aria-describedby={mergeDescribedBy(ariaDescribedBy, errorId, hintId)}
        className={[
          controlBaseClasses,
          'px-4 py-3 text-start leading-relaxed',
          getControlStateClasses(hasError),
          className ?? '',
        ]
          .filter(Boolean)
          .join(' ')}
        {...props}
      />
    );

    if (!label && !error && !hint) {
      return containerClassName ? (
        <div className={containerClassName}>{textareaElement}</div>
      ) : (
        textareaElement
      );
    }

    return (
      <FormField
        label={label}
        htmlFor={textareaId}
        error={error}
        errorId={errorId}
        hint={hint}
        hintId={hintId}
        required={required}
        className={containerClassName}
      >
        {textareaElement}
      </FormField>
    );
  },
);

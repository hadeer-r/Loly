import type { FieldValues, Path, UseFormSetError } from 'react-hook-form';
import { toError } from '../../../../lib/errors';

function normalizeFieldPath(key: string): string {
  const dotted = key.replace(/\[(\d+)\]/g, '.$1');
  return dotted
    .split('.')
    .map((segment) =>
      /^\d+$/.test(segment)
        ? segment
        : segment.charAt(0).toLowerCase() + segment.slice(1),
    )
    .join('.');
}

export function handleShippingError<T extends FieldValues>(
  error: unknown,
  setError: UseFormSetError<T>,
  translate: (key: string) => string,
): { isGlobal: boolean; message: string } {
  const parsed = toError(error);

  if (parsed.status === 404) {
    const message = translate('errors.notFound');
    setError('root', { message });
    return { isGlobal: false, message };
  }

  if (parsed.isGlobal) {
    return { isGlobal: true, message: parsed.message };
  }

  const entries = Object.entries(parsed.fields);
  if (entries.length > 0) {
    entries.forEach(([name, message]) => {
      setError(normalizeFieldPath(name) as Path<T>, { message });
    });
  } else {
    setError('root', { message: parsed.message });
  }

  return { isGlobal: false, message: parsed.message };
}

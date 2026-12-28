import type { FieldValues, UseFormSetError } from 'react-hook-form';
import { toError } from '../../../../lib/errors';

export function handleOfferError<T extends FieldValues>(
  error: unknown,
  values: T,
  setError: UseFormSetError<T>,
  translate: (key: string) => string,
) {
  const parsed = toError(error);
  if (parsed.code === 'Offer.TypeImmutable') {
    setError('type' as never, { message: translate('errors.typeImmutable') });
    return;
  }
  if (parsed.code === 'Offer.ConcurrentUpdate') {
    setError('root' as never, { message: translate('errors.concurrentUpdate') });
    return;
  }
  if (parsed.status === 404) {
    setError('root' as never, { message: translate('errors.notFound') });
    return;
  }
  if (parsed.isGlobal) return;
  const known = Object.entries(parsed.fields).filter(([name]) => name in values);
  known.forEach(([name, message]) => setError(name as never, { message }));
  if (!known.length) setError('root' as never, { message: parsed.message });
}

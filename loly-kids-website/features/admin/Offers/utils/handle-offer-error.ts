import type { FieldValues, Path, UseFormSetError } from 'react-hook-form';
import { toError } from '../../../../lib/errors';

const KNOWN_TOP_LEVEL_FIELDS = new Set([
  'type',
  'name',
  'description',
  'startAt',
  'endAt',
  'isFeatured',
  'isActive',
  'discountType',
  'discountValue',
  'payQuantity',
  'freeQuantity',
  'packagePrice',
  'productIds',
  'packageItems',
]);

function normalizeFieldPath(key: string): string {
  const dotted = key.replace(/\[(\d+)\]/g, '.$1');
  return dotted
    .split('.')
    .map((segment) => (/^\d+$/.test(segment) ? segment : segment.charAt(0).toLowerCase() + segment.slice(1)))
    .join('.');
}

function isKnownOfferField(path: string): boolean {
  const root = path.split('.')[0];
  return KNOWN_TOP_LEVEL_FIELDS.has(root);
}

export function handleOfferError<T extends FieldValues>(
  error: unknown,
  setError: UseFormSetError<T>,
  translate: (key: string) => string,
): { isGlobal: boolean; message: string } {
  const parsed = toError(error);

  if (parsed.code === 'Offer.TypeImmutable') {
    const message = translate('errors.typeImmutable');
    setError('type' as Path<T>, { message });
    return { isGlobal: false, message };
  }

  if (parsed.code === 'Offer.ConcurrentUpdate') {
    const message = translate('errors.concurrentUpdate');
    setError('root', { message });
    return { isGlobal: false, message };
  }

  if (parsed.status === 404) {
    const message = translate('errors.notFound');
    setError('root', { message });
    return { isGlobal: false, message };
  }

  if (parsed.isGlobal) {
    return { isGlobal: true, message: parsed.message };
  }

  const known = Object.entries(parsed.fields)
    .map(([name, message]) => [normalizeFieldPath(name), message] as const)
    .filter(([path]) => isKnownOfferField(path));

  known.forEach(([path, message]) => {
    setError(path as Path<T>, { message });
  });

  if (!known.length) {
    setError('root', { message: parsed.message });
  }

  return { isGlobal: false, message: parsed.message };
}

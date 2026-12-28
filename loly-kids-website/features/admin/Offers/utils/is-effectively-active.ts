import type { AdminOffer } from '../offers.types';

export function isEffectivelyActive(offer: Pick<AdminOffer, 'isActive' | 'startAt' | 'endAt'>, now = Date.now()) {
  const start = Date.parse(offer.startAt);
  const end = Date.parse(offer.endAt);
  return offer.isActive && Number.isFinite(start) && Number.isFinite(end) && now >= start && now <= end;
}

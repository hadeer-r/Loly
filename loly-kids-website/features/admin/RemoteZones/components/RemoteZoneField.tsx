import type { ComponentProps } from 'react';
import { useTranslations } from 'next-intl';
import { translateMessage } from '../../../../i18n/translate-message';

export const remoteZoneInputClass = 'w-full rounded-2xl bg-gray-50 p-3 text-start text-sm text-gray-800 outline-none focus:ring-2 focus:ring-loly-sky';

type RemoteZoneFieldProps = ComponentProps<'input'> & { label: string; error?: string };

export default function RemoteZoneField({ label, error, ...props }: RemoteZoneFieldProps) {
  const t = useTranslations('AdminRemoteZones');
  return (
    <label className="block space-y-1">
      <span className="px-2 text-start text-[10px] font-bold uppercase text-gray-400">{label}</span>
      <input className={remoteZoneInputClass} {...props} />
      {error && <span className="block px-2 text-xs text-red-500">{translateMessage(error, 'AdminRemoteZones', t)}</span>}
    </label>
  );
}

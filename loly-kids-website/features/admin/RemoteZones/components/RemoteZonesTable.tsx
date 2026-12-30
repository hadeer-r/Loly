'use client';

import { useLocale, useTranslations } from 'next-intl';
import { Pencil, Trash2 } from 'lucide-react';
import type { RemoteZone } from '../remote-zones.types';

function formatDate(value: string, locale: string) {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) return value;

  const dateLocale =
    locale ='en-US';

  return new Intl.DateTimeFormat(dateLocale, {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(date);
}

export default function RemoteZonesTable({ zones, onEdit, onDelete }: {
  zones: RemoteZone[];
  onEdit: (zone: RemoteZone) => void;
  onDelete: (zone: RemoteZone) => void;
}) {
  const t = useTranslations('AdminRemoteZones');
  const locale = useLocale();
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[980px] border-collapse text-start">
        <thead className="bg-gray-900 text-xs uppercase tracking-widest text-white">
          <tr>
            <th className="px-5 py-5 font-serif font-bold">{t('governorate')}</th>
            <th className="px-5 py-5 font-serif font-bold">{t('district')}</th>
            <th className="px-5 py-5 font-serif font-bold">{t('status')}</th>
            <th className="px-5 py-5 font-serif font-bold">{t('createdAt')}</th>
            <th className="px-5 py-5 font-serif font-bold">{t('updatedAt')}</th>
            <th className="px-5 py-5 text-center font-serif font-bold">{t('actions')}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {zones.map((zone) => (
            <tr key={zone.id} className="transition-colors hover:bg-loly-pink/5">
              <td className="px-5 py-5 font-bold text-gray-800">{zone.governorate}</td>
              <td className="px-5 py-5 text-sm text-gray-600">{zone.district || t('noDistrict')}</td>
              <td className="px-5 py-5"><span className={`rounded-full px-3 py-1 text-[10px] font-bold ${zone.isActive ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-500'}`}>{zone.isActive ? t('active') : t('inactive')}</span></td>
              <td dir="ltr" className="px-5 py-5 text-start text-sm text-gray-600">{formatDate(zone.createdAt, locale)}</td>
              <td dir="ltr" className="px-5 py-5 text-start text-sm text-gray-600">{formatDate(zone.updatedAt, locale)}</td>
              <td className="px-5 py-5">
                <div className="flex justify-center gap-2">
                  <button type="button" onClick={() => onEdit(zone)} aria-label={t('editAccessible', { name: zone.governorate })} className="rounded-xl bg-gray-50 p-2.5 text-gray-400 hover:bg-loly-sky/10 hover:text-loly-sky"><Pencil size={16} /></button>
                  <button type="button" onClick={() => onDelete(zone)} aria-label={t('deleteAccessible', { name: zone.governorate })} className="rounded-xl bg-gray-50 p-2.5 text-gray-400 hover:bg-red-50 hover:text-red-500"><Trash2 size={16} /></button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

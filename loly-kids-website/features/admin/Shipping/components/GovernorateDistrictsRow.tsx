'use client';

import { useTranslations } from 'next-intl';
import { FaTrash } from 'react-icons/fa';
import type { ShippingDistrict } from '../shipping.types';

interface GovernorateDistrictsRowProps {
  districts: ShippingDistrict[];
  updatingDistrictId: string | null;
  onToggleDistrictStatus: (district: ShippingDistrict) => void;
  onDeleteDistrict: (district: ShippingDistrict) => void;
}

export function GovernorateDistrictsRow({
  districts,
  updatingDistrictId,
  onToggleDistrictStatus,
  onDeleteDistrict,
}: GovernorateDistrictsRowProps) {
  const t = useTranslations('AdminShipping');

  if (districts.length === 0) {
    return <p className="text-sm text-gray-400">{t('noDistricts')}</p>;
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
      <table className="w-full min-w-[600px] border-collapse text-start text-sm">
        <thead className="bg-gray-100 text-[10px] font-bold uppercase tracking-widest text-gray-500">
          <tr>
            <th className="px-4 py-3">{t('nameAr')}</th>
            <th className="px-4 py-3">{t('nameEn')}</th>
            <th className="px-4 py-3">{t('shippingFee')}</th>
            <th className="px-4 py-3">{t('status')}</th>
            <th className="px-4 py-3 text-center">{t('actions')}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {districts.map((district) => {
            const isUpdating = updatingDistrictId === district.id;
            const fee = district.shippingRate?.fee;

            return (
              <tr key={district.id} className="transition-colors hover:bg-gray-50/70">
                <td className="px-4 py-3 font-medium text-gray-800" dir="rtl">
                  {district.nameAr}
                </td>
                <td className="px-4 py-3 font-medium text-gray-700" dir="ltr">
                  {district.nameEn}
                </td>
                <td className="px-4 py-3 font-bold text-loly-sky" dir="ltr">
                  {fee !== undefined ? `${fee} ${t('currency')}` : t('noRate')}
                </td>
                <td className="px-4 py-3">
                  <button
                    type="button"
                    disabled={isUpdating}
                    onClick={() => onToggleDistrictStatus(district)}
                    className={`rounded-full px-3 py-1 text-[10px] font-bold transition disabled:opacity-60 ${
                      district.isActive
                        ? 'bg-green-100 text-green-600 hover:bg-green-200'
                        : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                    }`}
                  >
                    {district.isActive ? t('active') : t('inactive')}
                  </button>
                </td>
                <td className="px-4 py-3 text-center">
                  <button
                    type="button"
                    onClick={() => onDeleteDistrict(district)}
                    className="inline-flex items-center gap-1 text-xs font-bold text-gray-400 transition-colors hover:text-red-500"
                  >
                    <FaTrash />
                    {t('delete')}
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

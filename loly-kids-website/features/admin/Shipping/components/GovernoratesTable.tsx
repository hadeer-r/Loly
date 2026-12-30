'use client';

import { useLocale, useTranslations } from 'next-intl';
import {
  FaChevronDown,
  FaChevronUp,
  FaEdit,
  FaPlus,
  FaTrash,
} from 'react-icons/fa';
import type { ShippingDistrict, ShippingGovernorate } from '../shipping.types';
import { GovernorateDistrictsRow } from './GovernorateDistrictsRow';

interface GovernoratesTableProps {
  governorates: ShippingGovernorate[];
  expandedGovernorateId: string | null;
  updatingGovernorateId: string | null;
  updatingDistrictId: string | null;
  onToggleExpand: (governorateId: string) => void;
  onToggleGovernorateStatus: (governorate: ShippingGovernorate) => void;
  onAddDistricts: (governorate: ShippingGovernorate) => void;
  onEditRates: (governorate: ShippingGovernorate) => void;
  onDeleteGovernorate: (governorate: ShippingGovernorate) => void;
  onToggleDistrictStatus: (district: ShippingDistrict) => void;
  onDeleteDistrict: (district: ShippingDistrict) => void;
}

export function GovernoratesTable({
  governorates,
  expandedGovernorateId,
  updatingGovernorateId,
  updatingDistrictId,
  onToggleExpand,
  onToggleGovernorateStatus,
  onAddDistricts,
  onEditRates,
  onDeleteGovernorate,
  onToggleDistrictStatus,
  onDeleteDistrict,
}: GovernoratesTableProps) {
  const locale = useLocale();
  const t = useTranslations('AdminShipping');

  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[760px] border-collapse text-start">
        <thead className="bg-gray-900 text-xs uppercase tracking-widest text-white">
          <tr>
            <th className="px-5 py-5 font-serif font-bold">{t('nameAr')}</th>
            <th className="px-5 py-5 font-serif font-bold">{t('nameEn')}</th>
            <th className="px-5 py-5 font-serif font-bold">{t('districts')}</th>
            <th className="px-5 py-5 font-serif font-bold">{t('status')}</th>
            <th className="px-5 py-5 font-serif font-bold">{t('updatedAt')}</th>
            <th className="px-5 py-5 text-center font-serif font-bold">
              {t('actions')}
            </th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {governorates.map((governorate) => {
            const isExpanded = expandedGovernorateId === governorate.id;
            const isUpdating = updatingGovernorateId === governorate.id;

            return (
              <GovernorateTableRows
                key={governorate.id}
                governorate={governorate}
                isExpanded={isExpanded}
                isUpdating={isUpdating}
                updatingDistrictId={updatingDistrictId}
                locale={locale}
                onToggleExpand={onToggleExpand}
                onToggleGovernorateStatus={onToggleGovernorateStatus}
                onAddDistricts={onAddDistricts}
                onEditRates={onEditRates}
                onDeleteGovernorate={onDeleteGovernorate}
                onToggleDistrictStatus={onToggleDistrictStatus}
                onDeleteDistrict={onDeleteDistrict}
              />
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

function GovernorateTableRows({
  governorate,
  isExpanded,
  isUpdating,
  updatingDistrictId,
  locale,
  onToggleExpand,
  onToggleGovernorateStatus,
  onAddDistricts,
  onEditRates,
  onDeleteGovernorate,
  onToggleDistrictStatus,
  onDeleteDistrict,
}: {
  governorate: ShippingGovernorate;
  isExpanded: boolean;
  isUpdating: boolean;
  updatingDistrictId: string | null;
  locale: string;
  onToggleExpand: (governorateId: string) => void;
  onToggleGovernorateStatus: (governorate: ShippingGovernorate) => void;
  onAddDistricts: (governorate: ShippingGovernorate) => void;
  onEditRates: (governorate: ShippingGovernorate) => void;
  onDeleteGovernorate: (governorate: ShippingGovernorate) => void;
  onToggleDistrictStatus: (district: ShippingDistrict) => void;
  onDeleteDistrict: (district: ShippingDistrict) => void;
}) {
  const t = useTranslations('AdminShipping');

  return (
    <>
      <tr className="transition-colors hover:bg-loly-pink/5">
        <td className="px-5 py-5 font-bold text-gray-800" dir="rtl">
          {governorate.nameAr}
        </td>
        <td className="px-5 py-5 font-semibold text-gray-700" dir="ltr">
          {governorate.nameEn}
        </td>
        <td className="px-5 py-5 text-sm text-gray-600">
          {t('districtsCount', { count: governorate.districts.length })}
        </td>
        <td className="px-5 py-5">
          <button
            type="button"
            disabled={isUpdating}
            onClick={() => onToggleGovernorateStatus(governorate)}
            className={`rounded-full px-3 py-1 text-[10px] font-bold transition disabled:opacity-60 ${
              governorate.isActive
                ? 'bg-green-100 text-green-600 hover:bg-green-200'
                : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
            }`}
          >
            {governorate.isActive ? t('active') : t('inactive')}
          </button>
        </td>
        <td className="px-5 py-5 text-sm text-gray-500" dir="ltr">
          {new Date(governorate.updatedAt).toLocaleDateString(locale)}
        </td>
        <td className="px-5 py-5">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => onToggleExpand(governorate.id)}
              aria-label={t(isExpanded ? 'hideDistricts' : 'showDistricts')}
              className="text-gray-400 transition-colors hover:text-loly-sky"
            >
              {isExpanded ? <FaChevronUp /> : <FaChevronDown />}
            </button>
            <button
              type="button"
              onClick={() => onAddDistricts(governorate)}
              className="flex items-center gap-1 text-xs font-bold text-gray-500 transition-colors hover:text-loly-sky"
            >
              <FaPlus />
              {t('addDistricts')}
            </button>
            <button
              type="button"
              disabled={governorate.districts.length === 0}
              onClick={() => onEditRates(governorate)}
              className="flex items-center gap-1 text-xs font-bold text-gray-500 transition-colors hover:text-loly-sky disabled:opacity-40"
            >
              <FaEdit />
              {t('editRates')}
            </button>
            <button
              type="button"
              onClick={() => onDeleteGovernorate(governorate)}
              className="flex items-center gap-1 text-xs font-bold text-gray-400 transition-colors hover:text-red-500"
            >
              <FaTrash />
              {t('delete')}
            </button>
          </div>
        </td>
      </tr>
      {isExpanded && (
        <tr className="bg-gray-50">
          <td colSpan={6} className="px-6 py-5">
            <GovernorateDistrictsRow
              districts={governorate.districts}
              updatingDistrictId={updatingDistrictId}
              onToggleDistrictStatus={onToggleDistrictStatus}
              onDeleteDistrict={onDeleteDistrict}
            />
          </td>
        </tr>
      )}
    </>
  );
}

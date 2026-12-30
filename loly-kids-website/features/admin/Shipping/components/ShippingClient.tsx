'use client';

import { useMemo, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { FaPlus, FaSearch } from 'react-icons/fa';
import { useAdminGovernorates } from '../hooks/useAdminGovernorates';
import { useDeleteDistrict } from '../hooks/useDeleteDistrict';
import { useDeleteGovernorate } from '../hooks/useDeleteGovernorate';
import { useUpdateDistrictStatus } from '../hooks/useUpdateDistrictStatus';
import { useUpdateGovernorateStatus } from '../hooks/useUpdateGovernorateStatus';
import type { ShippingDistrict, ShippingGovernorate } from '../shipping.types';
import { AddDistrictsDialog } from './AddDistrictsDialog';
import { CreateGovernorateDialog } from './CreateGovernorateDialog';
import { DeleteShippingDialog } from './DeleteShippingDialog';
import { ShippingContent } from './ShippingContent';
import { UpdateRatesDialog } from './UpdateRatesDialog';

export default function ShippingClient() {
  const locale = useLocale();
  const t = useTranslations('AdminShipping');
  const [search, setSearch] = useState('');
  const [expandedGovernorateId, setExpandedGovernorateId] = useState<string | null>(
    null,
  );
  const [isCreateOpen, setIsCreateOpen] = useState(false);
  const [addDistrictsTarget, setAddDistrictsTarget] =
    useState<ShippingGovernorate | null>(null);
  const [editRatesTarget, setEditRatesTarget] =
    useState<ShippingGovernorate | null>(null);
  const [deleteGovernorateTarget, setDeleteGovernorateTarget] =
    useState<ShippingGovernorate | null>(null);
  const [deleteDistrictTarget, setDeleteDistrictTarget] =
    useState<ShippingDistrict | null>(null);

  const query = useAdminGovernorates();
  const updateGovernorateStatus = useUpdateGovernorateStatus();
  const updateDistrictStatus = useUpdateDistrictStatus();
  const deleteGovernorate = useDeleteGovernorate();
  const deleteDistrict = useDeleteDistrict();

  const governorates = useMemo(() => {
    const searchValue = search.trim().toLowerCase();
    const list = query.data ?? [];
    if (!searchValue) return list;

    return list.filter(
      (gov) =>
        gov.nameAr.toLowerCase().includes(searchValue) ||
        gov.nameEn.toLowerCase().includes(searchValue) ||
        gov.districts.some(
          (district) =>
            district.nameAr.toLowerCase().includes(searchValue) ||
            district.nameEn.toLowerCase().includes(searchValue),
        ),
    );
  }, [query.data, search]);

  const updatingGovernorateId = updateGovernorateStatus.isPending
    ? (updateGovernorateStatus.variables?.governorateId ?? null)
    : null;
  const updatingDistrictId = updateDistrictStatus.isPending
    ? (updateDistrictStatus.variables?.districtId ?? null)
    : null;

  const localizedName = (item: { nameAr: string; nameEn: string }) =>
    locale === 'ar' ? item.nameAr : item.nameEn;

  return (
    <div
      className="min-h-screen bg-gray-50 pb-20"
      dir={locale === 'ar' ? 'rtl' : 'ltr'}
    >
      <main className="mx-auto max-w-7xl px-4 py-10 text-start md:px-6">
        <header className="mb-8 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="font-serif text-3xl font-bold text-gray-800">
              {t('pageTitle')}
            </h1>
            <p className="text-sm text-gray-400">{t('description')}</p>
          </div>
          <button
            type="button"
            onClick={() => setIsCreateOpen(true)}
            className="flex w-full items-center justify-center gap-2 rounded-2xl bg-loly-rose px-6 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-gray-900 active:scale-95 sm:w-auto"
          >
            <FaPlus />
            {t('createGovernorate')}
          </button>
        </header>

        <div className="mb-8 rounded-[2rem] border border-gray-100 bg-white p-6 shadow-sm">
          <div className="relative max-w-xl">
            <FaSearch className="absolute start-4 top-1/2 -translate-y-1/2 text-gray-400" />
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder={t('searchPlaceholder')}
              className="w-full rounded-xl border-none bg-gray-50 py-3 ps-12 pe-4 text-start outline-none focus:ring-2 focus:ring-loly-sky"
            />
          </div>
        </div>

        <section className="overflow-hidden rounded-[2.5rem] border border-gray-100 bg-white shadow-xl">
          <ShippingContent
            governorates={governorates}
            isLoading={query.isLoading}
            isError={query.isError}
            search={search}
            expandedGovernorateId={expandedGovernorateId}
            updatingGovernorateId={updatingGovernorateId}
            updatingDistrictId={updatingDistrictId}
            onRetry={() => void query.refetch()}
            onToggleExpand={(id) =>
              setExpandedGovernorateId((current) => (current === id ? null : id))
            }
            onToggleGovernorateStatus={(governorate) =>
              updateGovernorateStatus.mutate({
                governorateId: governorate.id,
                isActive: !governorate.isActive,
              })
            }
            onAddDistricts={setAddDistrictsTarget}
            onEditRates={setEditRatesTarget}
            onDeleteGovernorate={setDeleteGovernorateTarget}
            onToggleDistrictStatus={(district) =>
              updateDistrictStatus.mutate({
                districtId: district.id,
                isActive: !district.isActive,
              })
            }
            onDeleteDistrict={setDeleteDistrictTarget}
          />
        </section>
      </main>

      {isCreateOpen && (
        <CreateGovernorateDialog onClose={() => setIsCreateOpen(false)} />
      )}

      {addDistrictsTarget && (
        <AddDistrictsDialog
          key={addDistrictsTarget.id}
          governorate={addDistrictsTarget}
          onClose={() => setAddDistrictsTarget(null)}
        />
      )}

      {editRatesTarget && (
        <UpdateRatesDialog
          key={editRatesTarget.id}
          governorate={editRatesTarget}
          onClose={() => setEditRatesTarget(null)}
        />
      )}

      {deleteGovernorateTarget && (
        <DeleteShippingDialog
          title={t('deleteGovernorateTitle')}
          description={t('deleteGovernorateConfirmation', {
            name: localizedName(deleteGovernorateTarget),
          })}
          isPending={deleteGovernorate.isPending}
          onConfirm={() =>
            deleteGovernorate.mutate(deleteGovernorateTarget.id, {
              onSuccess: () => {
                if (expandedGovernorateId === deleteGovernorateTarget.id) {
                  setExpandedGovernorateId(null);
                }
                setDeleteGovernorateTarget(null);
              },
            })
          }
          onClose={() => setDeleteGovernorateTarget(null)}
        />
      )}

      {deleteDistrictTarget && (
        <DeleteShippingDialog
          title={t('deleteDistrictTitle')}
          description={t('deleteDistrictConfirmation', {
            name: localizedName(deleteDistrictTarget),
          })}
          isPending={deleteDistrict.isPending}
          onConfirm={() =>
            deleteDistrict.mutate(deleteDistrictTarget.id, {
              onSuccess: () => setDeleteDistrictTarget(null),
            })
          }
          onClose={() => setDeleteDistrictTarget(null)}
        />
      )}
    </div>
  );
}

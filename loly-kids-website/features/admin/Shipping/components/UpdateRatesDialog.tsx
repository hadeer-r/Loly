'use client';

import { useLocale, useTranslations } from 'next-intl';
import { zodResolver } from '@hookform/resolvers/zod';
import { useFieldArray, useForm } from 'react-hook-form';
import { useUpdateGovernorateRates } from '../hooks/useUpdateGovernorateRates';
import {
  updateRatesSchema,
  type UpdateRatesFormValues,
} from '../schemas/shipping';
import type { ShippingGovernorate } from '../shipping.types';
import { ShippingDialogFrame } from './ShippingDialogFrame';

const validationKeys = new Set([
  'feeRequired',
  'feeNonNegative',
  'twoDecimals',
  'districtRequired',
]);

export function UpdateRatesDialog({
  governorate,
  onClose,
}: {
  governorate: ShippingGovernorate;
  onClose: () => void;
}) {
  const locale = useLocale();
  const t = useTranslations('AdminShipping');
  const governorateName = locale === 'ar' ? governorate.nameAr : governorate.nameEn;

  const form = useForm<UpdateRatesFormValues>({
    resolver: zodResolver(updateRatesSchema),
    defaultValues: {
      districts: governorate.districts.map((district) => ({
        districtId: district.id,
        nameAr: district.nameAr,
        nameEn: district.nameEn,
        fee: district.shippingRate?.fee ?? 0,
        isActive: district.shippingRate?.isActive ?? district.isActive,
      })),
    },
  });

  const { fields } = useFieldArray({
    control: form.control,
    name: 'districts',
  });

  const mutation = useUpdateGovernorateRates(form.setError);
  const errorText = (message?: string) => {
    if (!message) return null;
    return validationKeys.has(message) ? t(`validation.${message}`) : message;
  };

  const submit = form.handleSubmit((values) => {
    mutation.mutate(
      {
        governorateId: governorate.id,
        body: {
          districts: values.districts.map((district) => ({
            districtId: district.districtId,
            fee: district.fee,
            isActive: district.isActive,
          })),
        },
      },
      { onSuccess: onClose },
    );
  });

  return (
    <ShippingDialogFrame
      title={t('editRatesTitle', { name: governorateName })}
      onClose={onClose}
    >
      <form
        onSubmit={submit}
        noValidate
        className="max-h-[80vh] space-y-5 overflow-y-auto p-7 text-start"
      >
        <div className="space-y-3">
          {fields.map((field, index) => {
            const rowErrors = form.formState.errors.districts?.[index];
            return (
              <div
                key={field.id}
                className="grid grid-cols-1 items-center gap-3 rounded-2xl border border-gray-100 bg-gray-50 p-4 sm:grid-cols-[1fr_140px_auto]"
              >
                <div className="min-w-0">
                  <p className="truncate font-semibold text-gray-800" dir="rtl">
                    {field.nameAr}
                  </p>
                  <p className="truncate text-xs text-gray-500" dir="ltr">
                    {field.nameEn}
                  </p>
                </div>

                <label className="block space-y-1">
                  <span className="block px-1 text-[10px] font-bold uppercase tracking-widest text-gray-400">
                    {t('shippingFee')}
                  </span>
                  <input
                    {...form.register(`districts.${index}.fee`, {
                      setValueAs: (value) => (value === '' ? NaN : Number(value)),
                    })}
                    type="number"
                    min={0}
                    step="0.01"
                    dir="ltr"
                    className="w-full rounded-xl border-0 bg-white p-2.5 text-sm font-medium outline-none ring-1 ring-gray-200 focus:ring-2 focus:ring-loly-sky"
                  />
                  {errorText(rowErrors?.fee?.message) && (
                    <span className="block px-1 text-xs text-red-500">
                      {errorText(rowErrors?.fee?.message)}
                    </span>
                  )}
                </label>

                <label className="flex items-center gap-2 rounded-xl bg-white px-3 py-2.5 text-xs font-semibold text-gray-600 ring-1 ring-gray-200 sm:mt-4">
                  <input
                    type="checkbox"
                    {...form.register(`districts.${index}.isActive`)}
                    className="h-4 w-4 accent-loly-sky"
                  />
                  {t('active')}
                </label>
              </div>
            );
          })}
        </div>

        {form.formState.errors.root?.message && (
          <p role="alert" className="text-sm text-red-500">
            {form.formState.errors.root.message}
          </p>
        )}

        <div className="flex gap-3 border-t border-gray-100 pt-5">
          <button
            type="button"
            onClick={onClose}
            disabled={mutation.isPending}
            className="flex-1 rounded-xl border border-gray-100 bg-white py-3 font-bold text-gray-500 hover:bg-gray-50 disabled:opacity-60"
          >
            {t('cancel')}
          </button>
          <button
            type="submit"
            disabled={mutation.isPending}
            className="flex-1 rounded-xl bg-gray-900 py-3 font-bold text-white transition hover:bg-loly-rose disabled:opacity-60"
          >
            {mutation.isPending ? t('saving') : t('saveChanges')}
          </button>
        </div>
      </form>
    </ShippingDialogFrame>
  );
}

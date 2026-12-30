'use client';

import { useTranslations } from 'next-intl';
import { zodResolver } from '@hookform/resolvers/zod';
import { useFieldArray, useForm } from 'react-hook-form';
import { Plus, Trash2 } from 'lucide-react';
import { useCreateGovernorate } from '../hooks/useCreateGovernorate';
import {
  createGovernorateSchema,
  type CreateGovernorateFormValues,
} from '../schemas/shipping';
import { ShippingDialogFrame } from './ShippingDialogFrame';

const validationKeys = new Set([
  'nameArRequired',
  'nameEnRequired',
  'nameTooLong',
  'feeRequired',
  'feeNonNegative',
  'twoDecimals',
  'districtRequired',
]);

export function CreateGovernorateDialog({ onClose }: { onClose: () => void }) {
  const t = useTranslations('AdminShipping');
  const form = useForm<CreateGovernorateFormValues>({
    resolver: zodResolver(createGovernorateSchema),
    defaultValues: {
      nameAr: '',
      nameEn: '',
      isActive: true,
      districts: [{ nameAr: '', nameEn: '', shippingFee: 0 }],
    },
  });

  const { fields, append, remove } = useFieldArray({
    control: form.control,
    name: 'districts',
  });

  const mutation = useCreateGovernorate(form.setError);
  const errorText = (message?: string) => {
    if (!message) return null;
    return validationKeys.has(message) ? t(`validation.${message}`) : message;
  };

  const submit = form.handleSubmit((values) => {
    mutation.mutate(
      {
        nameAr: values.nameAr.trim(),
        nameEn: values.nameEn.trim(),
        isActive: values.isActive,
        districts: values.districts.map((district) => ({
          nameAr: district.nameAr.trim(),
          nameEn: district.nameEn.trim(),
          shippingFee: district.shippingFee,
        })),
      },
      { onSuccess: onClose },
    );
  });

  return (
    <ShippingDialogFrame title={t('createGovernorate')} onClose={onClose}>
      <form
        onSubmit={submit}
        noValidate
        className="max-h-[80vh] space-y-5 overflow-y-auto p-7 text-start"
      >
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <label className="block space-y-2">
            <span className="block px-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">
              {t('nameAr')}
            </span>
            <input
              {...form.register('nameAr')}
              dir="rtl"
              maxLength={200}
              className="w-full rounded-2xl border-0 bg-gray-50 p-4 font-medium outline-none focus:ring-2 focus:ring-loly-sky"
            />
            {errorText(form.formState.errors.nameAr?.message) && (
              <span className="block px-2 text-xs text-red-500">
                {errorText(form.formState.errors.nameAr?.message)}
              </span>
            )}
          </label>

          <label className="block space-y-2">
            <span className="block px-2 text-[10px] font-bold uppercase tracking-widest text-gray-400">
              {t('nameEn')}
            </span>
            <input
              {...form.register('nameEn')}
              dir="ltr"
              maxLength={200}
              className="w-full rounded-2xl border-0 bg-gray-50 p-4 font-medium outline-none focus:ring-2 focus:ring-loly-sky"
            />
            {errorText(form.formState.errors.nameEn?.message) && (
              <span className="block px-2 text-xs text-red-500">
                {errorText(form.formState.errors.nameEn?.message)}
              </span>
            )}
          </label>
        </div>

        <label className="flex items-center gap-3 rounded-xl bg-gray-50 px-4 py-3 text-sm font-semibold text-gray-600">
          <input
            type="checkbox"
            {...form.register('isActive')}
            className="h-4 w-4 accent-loly-sky"
          />
          {t('active')}
        </label>

        <fieldset className="space-y-3">
          <legend className="text-[10px] font-bold uppercase tracking-widest text-gray-400">
            {t('initialDistricts')}
          </legend>

          {fields.map((field, index) => {
            const rowErrors = form.formState.errors.districts?.[index];
            return (
              <div
                key={field.id}
                className="grid grid-cols-1 items-start gap-3 rounded-2xl border border-gray-100 bg-gray-50 p-3 sm:grid-cols-[1fr_1fr_120px_auto]"
              >
                <label className="block space-y-1">
                  <span className="block px-1 text-[10px] font-bold uppercase tracking-widest text-gray-400">
                    {t('nameAr')}
                  </span>
                  <input
                    {...form.register(`districts.${index}.nameAr`)}
                    dir="rtl"
                    maxLength={200}
                    className="w-full rounded-xl border-0 bg-white p-3 text-sm outline-none ring-1 ring-gray-200 focus:ring-2 focus:ring-loly-sky"
                  />
                  {errorText(rowErrors?.nameAr?.message) && (
                    <span className="block px-1 text-xs text-red-500">
                      {errorText(rowErrors?.nameAr?.message)}
                    </span>
                  )}
                </label>

                <label className="block space-y-1">
                  <span className="block px-1 text-[10px] font-bold uppercase tracking-widest text-gray-400">
                    {t('nameEn')}
                  </span>
                  <input
                    {...form.register(`districts.${index}.nameEn`)}
                    dir="ltr"
                    maxLength={200}
                    className="w-full rounded-xl border-0 bg-white p-3 text-sm outline-none ring-1 ring-gray-200 focus:ring-2 focus:ring-loly-sky"
                  />
                  {errorText(rowErrors?.nameEn?.message) && (
                    <span className="block px-1 text-xs text-red-500">
                      {errorText(rowErrors?.nameEn?.message)}
                    </span>
                  )}
                </label>

                <label className="block space-y-1">
                  <span className="block px-1 text-[10px] font-bold uppercase tracking-widest text-gray-400">
                    {t('shippingFee')}
                  </span>
                  <input
                    {...form.register(`districts.${index}.shippingFee`, {
                      setValueAs: (value) => (value === '' ? NaN : Number(value)),
                    })}
                    type="number"
                    min={0}
                    step="0.01"
                    dir="ltr"
                    className="w-full rounded-xl border-0 bg-white p-3 text-sm outline-none ring-1 ring-gray-200 focus:ring-2 focus:ring-loly-sky"
                  />
                  {errorText(rowErrors?.shippingFee?.message) && (
                    <span className="block px-1 text-xs text-red-500">
                      {errorText(rowErrors?.shippingFee?.message)}
                    </span>
                  )}
                </label>

                <div className="sm:pt-5">
                  <button
                    type="button"
                    disabled={fields.length <= 1}
                    onClick={() => remove(index)}
                    aria-label={t('removeDistrict')}
                    className="inline-flex w-full items-center justify-center rounded-xl px-3 py-2.5 text-red-500 transition hover:bg-red-50 disabled:opacity-30 sm:w-auto"
                  >
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            );
          })}

          <button
            type="button"
            onClick={() => append({ nameAr: '', nameEn: '', shippingFee: 0 })}
            className="inline-flex items-center gap-2 rounded-xl bg-gray-100 px-4 py-2.5 text-sm font-bold text-gray-700 transition hover:bg-gray-200"
          >
            <Plus size={16} />
            {t('addDistrictRow')}
          </button>

          {errorText(form.formState.errors.districts?.message) && (
            <p className="text-xs text-red-500">
              {errorText(form.formState.errors.districts?.message)}
            </p>
          )}
        </fieldset>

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
            {mutation.isPending ? t('saving') : t('createGovernorate')}
          </button>
        </div>
      </form>
    </ShippingDialogFrame>
  );
}

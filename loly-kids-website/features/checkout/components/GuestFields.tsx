// components/GuestFields.tsx
import type { FieldErrors, UseFormRegister } from 'react-hook-form';
import { useTranslations } from 'next-intl';
import type { CheckoutValues } from '../schemas/schema';
import { translateMessage } from "../../../i18n/translate-message";
import EgyptLocationFields from '../../profile/components/EgyptLocationFields';


const fields = [
  ['fullName', 'Full Name', 'text'],
  ['phone', 'Phone', 'tel'],
  ['email', 'Email (optional)', 'email'],
  ['whatsAppPhone', 'WhatsApp (optional)', 'tel'],
  ['street', 'Street, Building, Apartment', 'text'],
] as const;

export default function GuestFields({ register, errors, governorateId, districtId, onGovernorateChange, onDistrictChange }: {
  register: UseFormRegister<CheckoutValues>;
  errors: FieldErrors<CheckoutValues>;
  governorateId: string;
  districtId: string;
  onGovernorateChange: (value: string) => void;
  onDistrictChange: (value: string) => void;
}) {
  const t = useTranslations('Checkout');
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-start font-serif">
      {fields.map(([name, label, type]) => {
        const fieldError = errors.guest?.[name];
        const inputId = `checkout-guest-${name}`;
        const errorId = `${inputId}-error`;

        return (
          <label key={name} htmlFor={inputId} className={name === 'street' ? 'md:col-span-2' : ''}>
            <span className="mb-2 block text-[10px] font-bold uppercase tracking-widest text-gray-400">
              {translateMessage(label, 'Checkout', t)}
            </span>
            <input
              id={inputId}
              type={type}
              aria-invalid={fieldError ? 'true' : 'false'}
              aria-describedby={fieldError ? errorId : undefined}
              {...register(`guest.${name}`)}
              className={`w-full rounded-2xl border bg-gray-50 px-5 py-3.5 text-sm outline-none focus:border-loly-pink ${fieldError ? 'border-red-500' : 'border-gray-100'}`}
            />
            {fieldError?.message && (
              <span id={errorId} role="alert" className="mt-1 block text-xs text-red-500">
                {translateMessage(fieldError.message, 'Checkout', t)}
              </span>
            )}
          </label>
        );
      })}
      <div className="contents">
        <EgyptLocationFields
          idPrefix="checkout-guest"
          governorateId={governorateId}
          districtId={districtId}
          onGovernorateChange={onGovernorateChange}
          onDistrictChange={onDistrictChange}
          governorateError={errors.guest?.governorateId?.message && translateMessage(errors.guest.governorateId.message, 'Checkout', t)}
          districtError={errors.guest?.districtId?.message && translateMessage(errors.guest.districtId.message, 'Checkout', t)}
        />
      </div>
    </div>
  );
}

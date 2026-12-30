'use client';

import { resolveSwatchColor } from '../utils/color-swatch';

export interface ColorSwatchOption {
  value: string;
  isAvailable: boolean;
}

interface Props {
  label: string;
  options: ColorSwatchOption[];
  value: string | null;
  onChange: (value: string) => void;
  unavailableLabel?: string;
}

export default function ColorSwatches({
  label,
  options,
  value,
  onChange,
  unavailableLabel,
}: Props) {
  if (!options.length) return null;

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2 text-xs">
        <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">
          {label}
        </span>
        {value && (
          <span className="font-semibold text-gray-800">{value}</span>
        )}
      </div>

      <div
        role="radiogroup"
        aria-label={label}
        className="flex flex-wrap items-center gap-3"
      >
        {options.map((option) => {
          const isSelected = value === option.value;
          const cssColor = resolveSwatchColor(option.value);
          const ariaLabel =
            !option.isAvailable && unavailableLabel
              ? `${option.value} — ${unavailableLabel}`
              : option.value;

          return (
            <button
              key={option.value}
              type="button"
              role="radio"
              aria-checked={isSelected}
              aria-label={ariaLabel}
              title={ariaLabel}
              onClick={() => onChange(option.value)}
              className={`group relative flex items-center justify-center rounded-full p-1 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-loly-sky focus-visible:ring-offset-2 ${
                isSelected
                  ? 'ring-2 ring-loly-rose ring-offset-2 scale-105'
                  : 'ring-1 ring-transparent hover:ring-gray-300 hover:scale-105'
              } ${!option.isAvailable ? 'opacity-50' : ''}`}
            >
              <span
                className="relative flex h-8 w-8 items-center justify-center overflow-hidden rounded-full border border-black/15 shadow-xs transition-transform"
                style={cssColor ? { backgroundColor: cssColor } : undefined}
              >
                {!cssColor && (
                  <span className="flex h-full w-full items-center justify-center bg-gray-100 text-[10px] font-bold text-gray-600">
                    {option.value.trim().slice(0, 2)}
                  </span>
                )}
                {!option.isAvailable && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 flex items-center justify-center"
                  >
                    <span className="h-[1.5px] w-10 -rotate-45 bg-gray-600/80 shadow-xs" />
                  </span>
                )}
              </span>

              <span className="pointer-events-none absolute -top-9 start-1/2 z-20 -translate-x-1/2 rtl:translate-x-1/2 whitespace-nowrap rounded-lg bg-gray-900 px-2 py-1 text-[11px] font-medium text-white opacity-0 shadow-md transition-opacity duration-150 group-hover:opacity-100 group-focus-visible:opacity-100">
                {option.value}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

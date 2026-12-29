interface Props {
  label: string;
  options: string[];
  value: string | null;
  onChange: (value: string) => void;
  disabledOptions?: Set<string>;
}

export default function OptionPicker({
  label,
  options,
  value,
  onChange,
  disabledOptions,
}: Props) {
  if (!options.length) return null;

  return (
    <div className="space-y-4">
      <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">{label}</p>
      <div className="flex flex-wrap gap-3">
        {options.map((option) => {
          const isDisabled = Boolean(disabledOptions?.has(option));
          const isSelected = !isDisabled && value === option;

          return (
            <button
              key={option}
              type="button"
              disabled={isDisabled}
              aria-disabled={isDisabled}
              aria-pressed={isSelected}
              onClick={() => {
                if (!isDisabled) onChange(option);
              }}
              className={`px-6 py-2.5 rounded-2xl font-bold text-sm border-2 transition-colors ${
                isDisabled
                  ? 'border-gray-100 bg-gray-50 text-gray-300 line-through cursor-not-allowed opacity-60'
                  : isSelected
                    ? 'border-loly-pink bg-loly-pink text-white'
                    : 'border-gray-100 bg-gray-50 text-gray-600 hover:border-gray-200'
              }`}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}

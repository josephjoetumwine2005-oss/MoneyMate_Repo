import type { TransactionType } from '@/types';

interface TypeToggleProps {
  value: TransactionType;
  onChange: (type: TransactionType) => void;
}

export default function TypeToggle({ value, onChange }: TypeToggleProps) {
  const options: { type: TransactionType; label: string }[] = [
    { type: 'expense', label: 'Expense' },
    { type: 'income', label: 'Income' },
  ];

  return (
    <div className="grid grid-cols-2 gap-1 p-1 bg-gray-100 rounded-xl">
      {options.map(({ type, label }) => (
        <button
          key={type}
          type="button"
          onClick={() => onChange(type)}
          className={`py-2 px-3 rounded-lg text-sm font-medium transition-all ${
            value === type
              ? type === 'income'
                ? 'bg-primary text-white shadow-sm'
                : 'bg-charcoal text-white shadow-sm'
              : 'text-gray-500 hover:text-charcoal'
          }`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}

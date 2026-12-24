import { Trash2 } from 'lucide-react';
import type { Transaction } from '@/types';
import { CATEGORY_COLORS } from '@/types';
import { formatDate, formatUGX } from '@/lib/format';

interface TransactionListProps {
  transactions: Transaction[];
  onDelete: (id: string) => void;
}

export default function TransactionList({ transactions, onDelete }: TransactionListProps) {
  if (transactions.length === 0) {
    return (
      <div className="py-10 text-center text-sm text-gray-400">
        No transactions yet. Use the Add Transaction button to get started.
      </div>
    );
  }

  return (
    <ul className="divide-y divide-gray-100">
      {transactions.map((t) => (
        <li key={t.id} className="flex items-center gap-3 py-3 group">
          <span
            className="w-2.5 h-2.5 rounded-full shrink-0"
            style={{ backgroundColor: CATEGORY_COLORS[t.category] ?? '#6B7280' }}
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-charcoal truncate">{t.name}</p>
            <p className="text-xs text-gray-400">
              {t.category} · {formatDate(t.date)}
            </p>
          </div>
          <span
            className={`text-sm font-semibold tabular-nums whitespace-nowrap ${
              t.type === 'income' ? 'text-primary' : 'text-charcoal'
            }`}
          >
            {t.type === 'income' ? '+' : '−'}
            {formatUGX(t.amount)}
          </span>
          <button
            onClick={() => onDelete(t.id)}
            aria-label={`Delete ${t.name}`}
            className="p-2 rounded-lg text-gray-300 hover:text-error hover:bg-red-50 transition-colors opacity-100 md:opacity-0 md:group-hover:opacity-100 md:focus:opacity-100"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </li>
      ))}
    </ul>
  );
}

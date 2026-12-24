import { ArrowDownCircle, ArrowUpCircle, Wallet } from 'lucide-react';
import { formatUGX } from '@/lib/format';

interface SummaryCardsProps {
  totalIncome: number;
  totalExpenses: number;
  balance: number;
}

export default function SummaryCards({ totalIncome, totalExpenses, balance }: SummaryCardsProps) {
  const positive = balance >= 0;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-medium uppercase tracking-wide text-gray-400">Total Income</span>
          <span className="p-2 rounded-lg bg-emerald-50">
            <ArrowDownCircle className="w-4 h-4 text-primary" />
          </span>
        </div>
        <p className="text-xl sm:text-2xl font-bold text-charcoal tabular-nums">{formatUGX(totalIncome)}</p>
      </div>

      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-medium uppercase tracking-wide text-gray-400">Total Expenses</span>
          <span className="p-2 rounded-lg bg-gray-100">
            <ArrowUpCircle className="w-4 h-4 text-charcoal" />
          </span>
        </div>
        <p className="text-xl sm:text-2xl font-bold text-charcoal tabular-nums">{formatUGX(totalExpenses)}</p>
      </div>

      <div
        className={`rounded-2xl p-5 shadow-sm text-white transition-colors ${
          positive ? 'bg-primary' : 'bg-error'
        }`}
      >
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs font-medium uppercase tracking-wide text-white/70">Remaining Balance</span>
          <span className="p-2 rounded-lg bg-white/15">
            <Wallet className="w-4 h-4 text-white" />
          </span>
        </div>
        <p className="text-xl sm:text-2xl font-bold tabular-nums">{formatUGX(balance)}</p>
      </div>
    </div>
  );
}

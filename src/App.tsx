import { useEffect, useMemo, useState } from 'react';
import { Plus, PieChart, Receipt, Wallet2 } from 'lucide-react';
import SummaryCards from '@/components/SummaryCards';
import TransactionList from '@/components/TransactionList';
import DoughnutChart from '@/components/DoughnutChart';
import AddTransactionModal from '@/components/AddTransactionModal';
import type { Transaction } from '@/types';
import { CATEGORY_COLORS } from '@/types';
import { loadTransactions, saveTransactions } from '@/lib/storage';

type Tab = 'transactions' | 'analytics';

export default function App() {
  const [transactions, setTransactions] = useState<Transaction[]>(() => loadTransactions());
  const [modalOpen, setModalOpen] = useState(false);
  const [tab, setTab] = useState<Tab>('transactions');

  useEffect(() => {
    saveTransactions(transactions);
  }, [transactions]);

  const totalIncome = useMemo(
    () => transactions.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0),
    [transactions],
  );
  const totalExpenses = useMemo(
    () => transactions.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0),
    [transactions],
  );
  const balance = totalIncome - totalExpenses;

  const categoryData = useMemo(() => {
    const totals = new Map<string, number>();
    for (const t of transactions) {
      if (t.type !== 'expense') continue;
      totals.set(t.category, (totals.get(t.category) ?? 0) + t.amount);
    }
    const entries = [...totals.entries()].sort((a, b) => b[1] - a[1]);
    return entries.map(([label, value]) => ({
      label,
      value,
      color: CATEGORY_COLORS[label] ?? '#6B7280',
    }));
  }, [transactions]);

  const recent = useMemo(
    () =>
      [...transactions]
        .sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id))
        .slice(0, 5),
    [transactions],
  );

  const allSorted = useMemo(
    () =>
      [...transactions].sort((a, b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id)),
    [transactions],
  );

  const handleAdd = (tx: Omit<Transaction, 'id'>) => {
    setTransactions((prev) => [
      { ...tx, id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}` },
      ...prev,
    ]);
  };

  const handleDelete = (id: string) => {
    setTransactions((prev) => prev.filter((t) => t.id !== id));
  };

  return (
    <div className="min-h-screen bg-gray-50 text-charcoal">
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="flex items-center justify-center w-9 h-9 rounded-xl bg-primary text-white">
              <Wallet2 className="w-5 h-5" />
            </span>
            <div className="leading-tight">
              <h1 className="text-base font-bold">MoneyMate</h1>
              <p className="text-[11px] text-gray-400 -mt-0.5">Student expense tracker</p>
            </div>
          </div>
          <button
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-primary hover:bg-primary-dark text-white text-sm font-semibold shadow-sm transition-colors"
          >
            <Plus className="w-4 h-4" />
            <span className="hidden sm:inline">Add Transaction</span>
            <span className="sm:hidden">Add</span>
          </button>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6 space-y-6 pb-24">
        <SummaryCards totalIncome={totalIncome} totalExpenses={totalExpenses} balance={balance} />

        <div className="flex gap-2 p-1 bg-white rounded-xl border border-gray-100 shadow-sm w-fit">
          {(
            [
              { id: 'transactions' as Tab, label: 'Transactions', icon: Receipt },
              { id: 'analytics' as Tab, label: 'Analytics', icon: PieChart },
            ]
          ).map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                tab === id ? 'bg-charcoal text-white' : 'text-gray-500 hover:text-charcoal'
              }`}
            >
              <Icon className="w-4 h-4" />
              {label}
            </button>
          ))}
        </div>

        {tab === 'transactions' ? (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            <section className="lg:col-span-3 bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
              <h2 className="text-sm font-semibold text-charcoal mb-2">All Transactions</h2>
              <TransactionList transactions={allSorted} onDelete={handleDelete} />
            </section>
            <section className="lg:col-span-2 bg-white rounded-2xl p-5 shadow-sm border border-gray-100 self-start">
              <h2 className="text-sm font-semibold text-charcoal mb-2">Recent Activity</h2>
              <TransactionList transactions={recent} onDelete={handleDelete} />
            </section>
          </div>
        ) : (
          <section className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h2 className="text-sm font-semibold text-charcoal mb-4">Expenses by Category</h2>
            {categoryData.length === 0 ? (
              <div className="py-10 text-center text-sm text-gray-400">
                Add expense transactions to see your spending breakdown.
              </div>
            ) : (
              <DoughnutChart data={categoryData} />
            )}
          </section>
        )}
      </main>

      <AddTransactionModal open={modalOpen} onClose={() => setModalOpen(false)} onAdd={handleAdd} />
    </div>
  );
}

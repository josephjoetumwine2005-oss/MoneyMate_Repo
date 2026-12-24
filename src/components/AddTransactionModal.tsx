import { useEffect, useState } from 'react';
import Modal from './Modal';
import TypeToggle from './TypeToggle';
import type { Transaction, TransactionType } from '@/types';
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES } from '@/types';
import { todayISO } from '@/lib/format';

interface AddTransactionModalProps {
  open: boolean;
  onClose: () => void;
  onAdd: (transaction: Omit<Transaction, 'id'>) => void;
}

interface Errors {
  name?: string;
  amount?: string;
  category?: string;
  date?: string;
}

export default function AddTransactionModal({ open, onClose, onAdd }: AddTransactionModalProps) {
  const [type, setType] = useState<TransactionType>('expense');
  const [name, setName] = useState('');
  const [amount, setAmount] = useState('');
  const [category, setCategory] = useState<string>('');
  const [date, setDate] = useState(todayISO());
  const [errors, setErrors] = useState<Errors>({});

  useEffect(() => {
    if (open) {
      setType('expense');
      setName('');
      setAmount('');
      setCategory('');
      setDate(todayISO());
      setErrors({});
    }
  }, [open]);

  const categories = type === 'income' ? INCOME_CATEGORIES : EXPENSE_CATEGORIES;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const next: Errors = {};
    if (!name.trim()) next.name = 'Please enter a transaction name.';
    const parsed = Number(amount);
    if (!amount.trim()) {
      next.amount = 'Please enter an amount.';
    } else if (Number.isNaN(parsed)) {
      next.amount = 'Amount must be a number.';
    } else if (parsed <= 0) {
      next.amount = 'Amount must be greater than zero.';
    }
    if (!category) next.category = 'Please choose a category.';
    if (!date) next.date = 'Please pick a date.';
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    onAdd({
      name: name.trim(),
      type,
      amount: Math.round(parsed),
      category,
      date,
    });
    onClose();
  };

  const inputCls = (hasError: boolean) =>
    `w-full px-3 py-2.5 rounded-xl border text-sm text-charcoal bg-white focus:outline-none focus:ring-2 transition-shadow ${
      hasError
        ? 'border-error focus:ring-error/30'
        : 'border-gray-200 focus:ring-primary/30 focus:border-primary'
    }`;

  return (
    <Modal open={open} onClose={onClose} title="Add Transaction">
      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        <TypeToggle
          value={type}
          onChange={(t) => {
            setType(t);
            setCategory('');
          }}
        />

        <div>
          <label htmlFor="tx-name" className="block text-xs font-medium text-gray-500 mb-1.5">
            Name
          </label>
          <input
            id="tx-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={type === 'income' ? 'e.g. Monthly allowance' : 'e.g. Lunch at cafeteria'}
            className={inputCls(!!errors.name)}
          />
          {errors.name && <p className="mt-1 text-xs text-error">{errors.name}</p>}
        </div>

        <div>
          <label htmlFor="tx-amount" className="block text-xs font-medium text-gray-500 mb-1.5">
            Amount (UGX)
          </label>
          <input
            id="tx-amount"
            type="number"
            min="0"
            step="1"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0"
            className={inputCls(!!errors.amount)}
          />
          {errors.amount && <p className="mt-1 text-xs text-error">{errors.amount}</p>}
        </div>

        <div>
          <label htmlFor="tx-category" className="block text-xs font-medium text-gray-500 mb-1.5">
            Category
          </label>
          <select
            id="tx-category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className={inputCls(!!errors.category)}
          >
            <option value="" disabled>
              Choose a category
            </option>
            {categories.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
          {errors.category && <p className="mt-1 text-xs text-error">{errors.category}</p>}
        </div>

        <div>
          <label htmlFor="tx-date" className="block text-xs font-medium text-gray-500 mb-1.5">
            Date
          </label>
          <input
            id="tx-date"
            type="date"
            value={date}
            max={todayISO()}
            onChange={(e) => setDate(e.target.value)}
            className={inputCls(!!errors.date)}
          />
          {errors.date && <p className="mt-1 text-xs text-error">{errors.date}</p>}
        </div>

        <button
          type="submit"
          className="w-full py-3 rounded-xl bg-primary hover:bg-primary-dark text-white text-sm font-semibold shadow-sm transition-colors"
        >
          Add Transaction
        </button>
      </form>
    </Modal>
  );
}

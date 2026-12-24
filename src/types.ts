export type TransactionType = 'income' | 'expense';

export interface Transaction {
  id: string;
  name: string;
  type: TransactionType;
  amount: number;
  category: string;
  date: string;
}

export const EXPENSE_CATEGORIES = [
  'Food',
  'Transport',
  'Accommodation',
  'Education',
  'Entertainment',
] as const;

export const INCOME_CATEGORIES = ['Allowance', 'Salary', 'Other'] as const;

export const CATEGORY_COLORS: Record<string, string> = {
  Food: '#16A34A',
  Transport: '#0D9488',
  Accommodation: '#1F2937',
  Education: '#65A30D',
  Entertainment: '#F59E0B',
  Allowance: '#16A34A',
  Salary: '#0D9488',
  Other: '#6B7280',
};

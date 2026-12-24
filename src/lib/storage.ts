import type { Transaction } from '@/types';
import { todayISO } from '@/lib/format';

const STORAGE_KEY = 'moneymate.transactions';

function isoDaysAgo(days: number): string {
  const d = new Date();
  d.setDate(d.getDate() - days);
  return d.toISOString().slice(0, 10);
}

function dateWithinWeek(): string {
  const today = todayISO();
  const older = isoDaysAgo(6);
  return today >= older ? today : older;
}

export function sampleTransactions(): Transaction[] {
  return [
    { id: 's1', name: 'Monthly allowance from home', type: 'income', amount: 800000, category: 'Allowance', date: dateWithinWeek() },
    { id: 's2', name: 'Semester tuition contribution', type: 'income', amount: 450000, category: 'Salary', date: dateWithinWeek() },
    { id: 's3', name: 'Hostel rent for the month', type: 'expense', amount: 300000, category: 'Accommodation', date: dateWithinWeek() },
    { id: 's4', name: 'Groceries at Kikuubo market', type: 'expense', amount: 85000, category: 'Food', date: dateWithinWeek() },
    { id: 's5', name: 'Boda boda rides to campus', type: 'expense', amount: 40000, category: 'Transport', date: dateWithinWeek() },
    { id: 's6', name: 'Textbooks and printing notes', type: 'expense', amount: 60000, category: 'Education', date: dateWithinWeek() },
    { id: 's7', name: 'Movie night with friends', type: 'expense', amount: 25000, category: 'Entertainment', date: dateWithinWeek() },
    { id: 's8', name: 'Lunch at campus cafeteria', type: 'expense', amount: 30000, category: 'Food', date: dateWithinWeek() },
  ];
}

export function loadTransactions(): Transaction[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) return sampleTransactions();
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return sampleTransactions();
    return parsed.filter(
      (t): t is Transaction =>
        typeof t === 'object' &&
        t !== null &&
        typeof (t as Transaction).id === 'string' &&
        typeof (t as Transaction).name === 'string' &&
        typeof (t as Transaction).amount === 'number' &&
        typeof (t as Transaction).date === 'string' &&
        ((t as Transaction).type === 'income' || (t as Transaction).type === 'expense') &&
        typeof (t as Transaction).category === 'string',
    );
  } catch {
    return sampleTransactions();
  }
}

export function saveTransactions(transactions: Transaction[]): void {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
  } catch {
    // storage unavailable (private mode); app still works in-memory
  }
}

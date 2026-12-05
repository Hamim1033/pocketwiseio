import { describe, it, expect } from 'vitest';
import { getAccountBalance, loanRemaining, totalOutstandingLoans, billNextDue, billMonthlyCost } from '@/lib/finance';
import { getDateRange, inRange } from '@/lib/dateRange';
import { generateInsights } from '@/lib/insights';
import { Account, Bill, Budget, Loan, Transaction, Transfer } from '@/lib/types';

describe('Finance calculations', () => {
  const cash: Account = { id: 'a1', name: 'Cash', type: 'cash', balance: 500, icon: '💵' };
  const bkash: Account = { id: 'a2', name: 'bKash', type: 'bkash', balance: 200, icon: '📲' };

  it('transfers move money between accounts without counting as income or expense', () => {
    const transfers: Transfer[] = [
      { id: 'tr1', fromAccountId: 'a1', toAccountId: 'a2', amount: 150, date: '2026-11-01' },
    ];
    const ledger = { transactions: [] as Transaction[], transfers, loans: [] as Loan[] };
    expect(getAccountBalance(cash, ledger)).toBe(350);
    expect(getAccountBalance(bkash, ledger)).toBe(350);
  });

  it('tracks loan principal, partial repayments, and simple interest accurately', () => {
    const loan: Loan = {
      id: 'l1',
      direction: 'borrowed',
      person: 'City Bank',
      label: 'Personal',
      principal: 1000,
      interestRate: 10,
      startDate: '2026-01-01',
      dueDate: '2026-12-31',
      accountId: 'a1',
      payments: [{ id: 'p1', amount: 400, date: '2026-06-01', accountId: 'a1' }],
    };
    // After 1 year (365 days), 600 principal + 10% simple interest = 660
    const rem = loanRemaining(loan, new Date(2027, 0, 1));
    expect(rem).toBeCloseTo(660, 1);
    expect(totalOutstandingLoans([loan], new Date(2027, 0, 1))).toBeCloseTo(660, 1);
    // Cash account: 500 start + 1000 borrowed - 400 repaid = 1100
    expect(getAccountBalance(cash, { transactions: [], transfers: [], loans: [loan] })).toBe(1100);
  });

  it('computes bill monthly cost and next due date', () => {
    const bill: Bill = {
      id: 'b1', name: 'Internet', icon: '🌐', amount: 1200, frequency: 'yearly',
      anchorDate: '2026-01-15', category: 'Bills', categoryIcon: '📄', account: 'Cash',
      remindDaysBefore: 3, active: true,
    };
    expect(billMonthlyCost(bill)).toBe(100);
    expect(billNextDue(bill, new Date(2026, 10, 3))).toBe('2027-01-15');
  });
});

describe('Date range filtering', () => {
  it('computes this_month and equivalent previous month', () => {
    const r = getDateRange('this_month', undefined, undefined, new Date(2026, 10, 15));
    expect(r.start).toBe('2026-11-01');
    expect(r.end).toBe('2026-11-30');
    expect(r.prevStart).toBe('2026-10-01');
    expect(r.prevEnd).toBe('2026-10-30');
    expect(inRange('2026-11-10', r.start, r.end)).toBe(true);
    expect(inRange('2026-10-10', r.start, r.end)).toBe(false);
  });

  it('computes custom range with equal-length previous period', () => {
    const r = getDateRange('custom', '2026-11-10', '2026-11-20');
    expect(r.start).toBe('2026-11-10');
    expect(r.end).toBe('2026-11-20');
    expect(r.prevStart).toBe('2026-10-31');
    expect(r.prevEnd).toBe('2026-11-10');
  });
});

describe('Rule-based insights engine', () => {
  it('flags exceeded budget and rising spending using only real records', () => {
    const transactions: Transaction[] = [
      { id: '1', type: 'expense', amount: 300, category: 'Food', categoryIcon: '🍔', description: 'Groceries', date: '2026-11-02', account: 'Cash' },
      { id: '2', type: 'expense', amount: 100, category: 'Food', categoryIcon: '🍔', description: 'Groceries', date: '2026-10-02', account: 'Cash' },
    ];
    const budgets: Budget[] = [
      { id: 'b1', category: 'Food', categoryIcon: '🍔', limit: 250, spent: 300, period: 'monthly' },
    ];
    const range = getDateRange('this_month', undefined, undefined, new Date(2026, 10, 3));
    const insights = generateInsights({ transactions, budgets, loans: [], bills: [], goals: [], range, cs: '$', now: new Date(2026, 10, 3) });
    expect(insights.some(i => i.title.includes('Food budget exceeded'))).toBe(true);
    expect(insights.some(i => i.title.includes('Food spending up 200%'))).toBe(true);
    expect(insights.some(i => i.title.includes('No income recorded'))).toBe(true);
  });
});
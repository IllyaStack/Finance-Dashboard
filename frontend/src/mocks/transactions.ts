import type { Transaction } from '../types/transaction';

export const mockTransactions: Transaction[] = [
    {
        id: 'txn-001',
        amount: 150000,
        type: 'income',
        categoryId: 'salary',
        date: '2026-12-01',
        description: 'Monthly salary'
    },
    {
        id: 'txn-002',
        amount: 50000,
        type: 'expense',
        categoryId: 'housing',
        date: '2026-12-02',
        description: 'Monthly rent'
    },
    {
        id: 'txn-003',
        amount: 4599,
        type: 'expense',
        categoryId: 'food',
        date: '2026-12-03',
        description: 'Groceries'
    },
    {
        id: 'txn-004',
        amount: 30000,
        type: 'income',
        categoryId: 'freelance',
        date: '2026-12-04',
        description: 'Website development'
    },
    {
        id: 'txn-005',
        amount: 2990,
        type: 'expense',
        categoryId: 'transport',
        date: '2026-12-05',
        description: 'Public transport'
    }
];
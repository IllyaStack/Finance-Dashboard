import type { Budget } from '../types/budget';

export const mockBudgets: Budget[] = [
    {
        id: 'budget-001',
        limit: 200000,
        categoryId: 'salary',
        month: '2026-12'
    },
    {
        id: 'budget-002',
        limit: 300000,
        categoryId: 'food',
        month: '2026-12'
    },
    {
        id: 'budget-003',
        limit: 400000,
        categoryId: 'transport',
        month: '2026-12'
    },
    {
        id: 'budget-004',
        limit: 600000,
        categoryId: 'entertainment',
        month: '2026-12'
    }
]
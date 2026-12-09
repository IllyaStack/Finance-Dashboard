import type { Category } from '../types/category';

export const mockCategories: Category[] = [
    {
        id: 'salary',
        name: 'Salary',
        type: 'income',
        color: '#22c55e'
    },
    {
        id: 'freelance',
        name: 'Freelance',
        type: 'income',
        color: '#14b8a6'
    },
    {
        id: 'housing',
        name: 'Housing',
        type: 'expense',
        color: '#6366f1'
    },
    {
        id: 'food',
        name: 'Food',
        type: 'expense',
        color: '#f59e0b'
    },
    {
        id: 'transport',
        name: 'Transport',
        type: 'expense',
        color: '#3b82f6'
    },
    {
        id: 'entertainment',
        name: 'Entertainment',
        type: 'expense',
        color: '#ec4899'
    }
];
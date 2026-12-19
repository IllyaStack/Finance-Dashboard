import {z} from 'zod';

import type { Category } from '../../../types/category';

const transactionSchema = z.object({
    
    description: z.string()
        .trim()
        .min(1, 'Description is required')
        .max(100, 'Maximum 100 characters'),

    amount: z.string()
        .trim()
        .regex(
            /^\d{1,9}([.,]\d{1,2})?$/,
            'Enter a valid amount'
        )
        .refine(
            value => Number(value.replace(',', '.')) > 0,
            'Amount must be greater than zero'
        ),

    type: z.enum(['income', 'expense']),

    categoryId: z.string()
        .min(1, 'Select a category'),
    
    date: z.iso.date()

});

export type TransactionFormData = 
    z.infer<typeof transactionSchema>;

export function createTransactionSchema(
    categories: readonly Category[]
) {
    return transactionSchema.refine(
        data => categories.some(category => 
            category.id === data.categoryId &&
            category.type === data.type
        ),
        {
            message: 'Select a valid category for this type',
            path: ['categoryId']
        }
    );
}
import type { TransactionType } from './transaction.ts';

export interface Category {
    id: string;
    name: string;
    type: TransactionType;
    color: string;
}
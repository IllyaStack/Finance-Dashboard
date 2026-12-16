import type { TransactionType } from "./transaction";

export type TransactionSort =
    | 'newest'
    | 'oldest'
    | 'highest'
    | 'lowest';

export interface TransactionFilters {
    search: string;
    type: TransactionType | 'all';
    categoryId: string;
    sort: TransactionSort;
}

export type FilterKey =
    | 'search'
    | 'type'
    | 'category'
    | 'sort';
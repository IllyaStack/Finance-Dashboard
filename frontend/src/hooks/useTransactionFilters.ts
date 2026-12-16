import { useSearchParams } from "react-router-dom";

import type {
    TransactionFilters,
    TransactionSort,
    FilterKey
} from '../types/transactionFilters'

export function useTransactionFilters() {
    
    const [searchParams, setSearchParams] =
        useSearchParams(); // this is Destructuring.
    // We are using Array Destructuring 

    const rawType = searchParams.get('type'); // this is also called 
    const rawSort = searchParams.get('sort'); // Defensive Programming

    const type: TransactionFilters['type'] =
        rawType === 'income' || rawType === 'expense'
            ? rawType
            : 'all';

    const sort: TransactionSort =
        rawSort === 'oldest' ||
        rawSort === 'highest' ||
        rawSort === 'lowest'
            ? rawSort
            : 'newest';

    const filters: TransactionFilters = {
        search: searchParams.get('search') ?? '',
        type,
        categoryId: searchParams.get('category') || 'all',
        sort
    };

    function setFilter(key: FilterKey, value: string) {
        setSearchParams(previous => {
            const next = new URLSearchParams(previous);

            if (
                value === '' ||
                value === 'all' ||
                (key === 'sort' && value === 'newest')
            ) {
                next.delete(key);
            } else {
                next.set(key, value);
            }

            return next;

        }, {replace: true}); // Replace here means that React will replace current
                             // record is browsers history and will not create a new one
    }

    function resetFilters() {
        
        setSearchParams(previous => {

            const next = new URLSearchParams(previous);

            next.delete('search');
            next.delete('type');
            next.delete('category');
            next.delete('sort');

            return next;
        }, {replace: true});
    }

    return {
        filters,
        setFilter,
        resetFilters
    };
}
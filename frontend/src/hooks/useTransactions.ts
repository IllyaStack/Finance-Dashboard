import {useQuery, useMutation, useQueryClient} from '@tanstack/react-query';

import {getTransactions, createTransaction, updateTransaction, deleteTransaction} from '../api/transactions.ts';
import {queryKeys} from '../api/queryKeys.ts';

import type {Transaction} from '../types/transaction.ts';


export function useTransactions() {
    return useQuery({
        queryKey: queryKeys.transactions,
        queryFn: getTransactions
    });
}


export function useCreateTransaction() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: createTransaction,

        onSuccess: () => {
            return queryClient.invalidateQueries({ 
                queryKey: queryKeys.transactions 
            });
        }
    });
}


export function useDeleteTransaction() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteTransaction,

        onSuccess: () => {
            return queryClient.invalidateQueries({ 
                queryKey: queryKeys.transactions 
            });
        }
    });
}


export function useUpdateTransaction() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            data
        }: {
            id: string;
            data: Partial<Omit<Transaction, 'id'>>;
        }) => updateTransaction(id, data),

        onSuccess: () => {
            return queryClient.invalidateQueries({ 
                queryKey: queryKeys.transactions 
            });
        }  
    });
}
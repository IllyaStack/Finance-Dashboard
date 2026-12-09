import {useQuery, useQueryClient, useMutation} from "@tanstack/react-query";

import {getBudgets, createBudget, updateBudget, deleteBudget} from "../api/budgets.ts";
import {queryKeys} from "../api/queryKeys.ts";

import type {Budget} from "../types/budget.ts";


export function useBudgets() {
    return useQuery({
        queryKey: queryKeys.budgets,
        queryFn: getBudgets
    });
}


export function useCreateBudget() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: createBudget,

        onSuccess: () => {
            return queryClient.invalidateQueries({
                queryKey: queryKeys.budgets
            });
        }  
    });
}


export function useDeleteBudget() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteBudget,

        onSuccess: () => {
            return queryClient.invalidateQueries({
                queryKey: queryKeys.budgets
            });
        }
    });
}


export function useUpdateBudget() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            data
        }: {
            id: string;
            data: Partial<Omit<Budget, 'id'>>;
        }) => updateBudget(id, data),

        onSuccess: () => {
            return queryClient.invalidateQueries({
                queryKey: queryKeys.budgets
            });
        }
    });
}
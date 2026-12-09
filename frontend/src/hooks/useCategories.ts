import {useQuery, useMutation, useQueryClient} from '@tanstack/react-query';

import {getCategories, createCategory, updateCategory, deleteCategory} from '../api/categories.ts';
import {queryKeys} from '../api/queryKeys.ts';

import type {Category} from '../types/category.ts';


export function useCategories() {
    return useQuery({
        queryKey: queryKeys.categories,
        queryFn: getCategories
    });
}


export function useCreateCategory() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: createCategory,

        onSuccess: () => {
            return queryClient.invalidateQueries({ 
                queryKey: queryKeys.categories 
            });
        }
    });
}


export function useDeleteCategory() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: deleteCategory,

        onSuccess: () => {
            return queryClient.invalidateQueries({
                queryKey: queryKeys.categories
            });
        }  
    });
}


export function useUpdateCategory() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: ({
            id,
            data
        }: {
            id: string;
            data: Partial<Omit<Category, 'id'>>;
        }) => updateCategory(id, data),

        onSuccess: () => {
            return queryClient.invalidateQueries({
                queryKey: queryKeys.categories
            });
        }
    });
}
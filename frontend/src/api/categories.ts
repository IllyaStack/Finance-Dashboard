import type {Category} from '../types/category';
import {mockCategories} from '../mocks/categories';
import {delay} from '../utils/delay';

let categories: Category[] = 
    mockCategories.map(category => ({ ...category }));

export async function getCategories(): Promise<Category[]> {
    await delay(500);

    return categories.map(category => ({ ...category }));
}

export async function createCategory(
    data: Omit<Category, 'id'>
): Promise<Category> {
    await delay(500);

    const newCategory: Category = {
        ...data,
        id: crypto.randomUUID()
    };

    categories.push(newCategory);

    return { ...newCategory };
}

export async function deleteCategory(
    id: string
): Promise<void> {
    await delay(500);
    
    const exists = categories.some(
        (category) => category.id === id
    );

    if (!exists) {
        throw new Error('Category not found');
    }

    categories = categories.filter((category) => category.id !== id);
}

export async function updateCategory(
    id: string,
    data: Partial<Omit<Category, 'id'>>
): Promise<Category> {
    await delay(500);

    const index = categories.findIndex(
        (category) => category.id === id
    );

    if (index === -1) {
        throw new Error('Category not found');
    }

    const updatedCategory: Category = {
        ...categories[index],
        ...data,
        id
    };

    categories[index] = updatedCategory;

    return { ...updatedCategory };
}


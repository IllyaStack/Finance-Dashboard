import type {Category} from '../types/category';
import {mockCategories} from '../mocks/categories';
import {delay} from '../utils/delay';

let categories: Category[] = 
    mockCategories.map(category => ({ ...category }));

export async function getCategories(): Promise<Category[]> {
    await delay(500);
    
    return categories.map(category => ({ ...category }));
}
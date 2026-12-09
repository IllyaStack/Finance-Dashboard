import type { Budget } from '../types/budget';
import { mockBudgets } from '../mocks/budgets';
import { delay } from '../utils/delay';

let budgets: Budget[] = 
    mockBudgets.map(budget => ({ ...budget }));

export async function getBudgets(): Promise<Budget[]> {
    await delay(500);

    return budgets.map(budget => ({ ...budget }));
}

export async function createBudget(
    data: Omit<Budget, 'id'>
): Promise<Budget> {
    await delay(500);

    const newBudget: Budget = {
        ...data,
        id: crypto.randomUUID()
    };

    budgets.push(newBudget);

    return { ...newBudget };
}

export async function deleteBudget(
    id: string
): Promise<void> {
    await delay(500);

    const exists = budgets.some(
        budget => budget.id === id
    );

    if (!exists) {
        throw new Error('Budget not found');
    }

    budgets = budgets.filter((budget) => budget.id !== id);
}

export async function updateBudget(
    id: string,
    data: Partial<Omit<Budget, 'id'>>
): Promise<Budget> {
    await delay(500);

    const index = budgets.findIndex(
        budget => budget.id === id
    );

    if (index === -1) {
        throw new Error('Budget not found');
    }

    const updatedBudget: Budget = {
        ...budgets[index],
        ...data,
        id
    };

    budgets[index] = updatedBudget;

    return { ...updatedBudget };
}
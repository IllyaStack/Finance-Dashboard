import type { Budget } from '../types/budget';
import { mockBudgets } from '../mocks/budgets';
import { delay } from '../utils/delay';

let budgets: Budget[] = 
    mockBudgets.map(budget => ({ ...budget }));

export async function getBudgets(): Promise<Budget[]> {
    await delay(500);

    return budgets.map(budget => ({ ...budget }));
}
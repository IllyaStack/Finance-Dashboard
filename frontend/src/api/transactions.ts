import type { Transaction } from '../types/transaction';
import { mockTransactions } from '../mocks/transactions';
import { delay } from '../utils/delay';

let transactions: Transaction[] = 
    mockTransactions.map(transaction => ({ ...transaction }));

export async function getTransactions(): Promise<Transaction[]> {
    await delay(500);

    return transactions.map(transaction => ({ ...transaction }));
}

export async function createTransaction(
    data: Omit<Transaction, 'id'>
): Promise<Transaction> {
    await delay(500);

    const newTransaction: Transaction = {
        ...data,
        id: crypto.randomUUID()
    };

    transactions.push(newTransaction);

    return { ...newTransaction };
}

export async function deleteTransaction(
    id: string
): Promise<void> {
    await delay(500);

    const exists = transactions.some(
        transaction => transaction.id === id
    );

    if (!exists) {
        throw new Error(`Transaction with id ${id} not found`);
    }

    transactions = transactions.filter(
        transaction => transaction.id !== id
    );
}

export async function updateTransaction(
    id: string,
    data: Partial<Omit<Transaction, 'id'>>
): Promise<Transaction> {
    await delay(500);

    const index = transactions.findIndex(
        transaction => transaction.id === id
    );

    if (index === -1) {
        throw new Error(`Transaction with id ${id} not found`);
    }

    const updatedTransaction: Transaction = {
        ...transactions[index],
        ...data,
        id
    };

    transactions[index] = updatedTransaction;

    return { ...updatedTransaction };
}
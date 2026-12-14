import type {Transaction} from '../types/transaction';
import type {FinancialSummary} from '../types/financialSummary';

export function calculateSummery( // Local Mutation
    transactions: readonly Transaction[] // Only to read and to not change anything
                                         // this principe is called immutability
                                         // if we wanted more controll over the transactions
                                         // we could use a mutable array instead of a readonly array
                                         // ReadonlyArray<Readonly<Transaction>>
): FinancialSummary {

    const totals = transactions.reduce( // So reduce here is basically a method 
                                        // that takes an array and reduces it to 
                                        // a single value, in this case an object with 
                                        // income and expenses, so that it becomes a single object  
        (accumulator, transaction) => {

            if (transaction.type === 'income') {
                accumulator.income += transaction.amount;
            } else {
                accumulator.expenses += transaction.amount;
            }

            return accumulator; // btw here fe accumulator is an object
        },
        {
            income: 0,
            expenses: 0,
        }
    );

    const balance = totals.income - totals.expenses;

    const savingsRate = totals.income > 0
        ? (balance / totals.income) * 100
        : null;

    return {
        ...totals,
        balance,
        savingsRate
    };

    // The key thing here also to understand is that as we could see, we change
    // Transaction object, but with a huge 'but' - an object that we change is a local
    // version of an external one, so we really stick to Immutability anyway
    // this is exectly what 'Local Mutation' means.
}

export function calculateIncome( // Typical way
    transactions: readonly Transaction[]
): number {
    const incomeTransactions = transactions.filter(
        transactions => transactions.type = 'income'
    );

    const totalIncome = incomeTransactions.reduce(
        (sum, incomeTransactions) => sum + incomeTransactions.amount, 0
    );

    return totalIncome
}

export function calculateExpenses( // Method Chaining
    transactions: readonly Transaction[]
): number {
    const result = transactions
        .filter(transactions => transactions.type)
        .reduce((sum, transactions) => sum + transactions.amount, 0)
    
    return result;
}

export function filterByCategory(
    transactions: readonly Transaction[],
    categoryId: string
): Transaction[] {

    return transactions.filter(
        transactions => transactions.type === categoryId
    );
}
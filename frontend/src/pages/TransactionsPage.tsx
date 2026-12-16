import {
    useTransactions,
    useCreateTransaction,
    useUpdateTransaction,
    useDeleteTransaction,
} from '../hooks/useTransactions';

import { useCategories } from '../hooks/useCategories';
import { useTransactionFilters } from '../hooks/useTransactionFilters';

import { TransactionFilters } from '../features/transactions/components/TransactionFilters';

import {
    filterTransactions,
    sortTransactions,
    calculateIncome,
    calculateExpenses
} from '../utils/finance'

import { formatCurrency, formatDate } from '../utils/formatters';

export function TransactionsPage() {

    const transactionsQuery = useTransactions();
    const categoriesQuery = useCategories();

    const createMutation = useCreateTransaction();
    const updateMutation = useUpdateTransaction();
    const deleteMutation = useDeleteTransaction();

    const {
        filters,
        setFilter,
        resetFilters
    } = useTransactionFilters();

    const isBusy =
        createMutation.isPending ||
        updateMutation.isPending ||
        deleteMutation.isPending;

    const mutationError =
        createMutation.error ||
        updateMutation.error ||
        deleteMutation.error;

    if (
        transactionsQuery.isPending ||
        categoriesQuery.isPending
    ) {
        return <p>Loading transactions...</p>;
    }

    if (
        transactionsQuery.isError ||
        categoriesQuery.isError
    ) {
        return (
            <p>
                {  
                    transactionsQuery.error?.message ??
                    categoriesQuery.error?.message
                }
            </p>
        );
    }

    const transactions = transactionsQuery.data;
    const categories = categoriesQuery.data;

    const filtered = filterTransactions(
        transactions,
        filters
    );

    const visibleTransactions = sortTransactions(
        filtered,
        filters.sort
    );

    const income = calculateIncome(filtered);
    const expenses = calculateExpenses(filtered);

    return (
        <section>
            <h1>Transactions</h1>

            <p>Manage your financial activity.</p>

            <button
                disabled={isBusy}
                onClick={() => {
                    createMutation.mutate({
                        amount: 1500,
                        type: 'expense',
                        categoryId: 'food',
                        date: '2026-12-9',
                        description: 'Test Transaction',
                    })
                }}
            >
                Add test transaction
            </button>

            <TransactionFilters
                filters={filters}
                categories={categories}
                onFilterChange={setFilter}
                onReset={resetFilters}
            />

            <div className="filtered-summary">
                <span>Income: {formatCurrency(income)}</span>
                <span>Expenses: {formatCurrency(expenses)}</span>
            </div>

            <p>
                Showing {visibleTransactions.length}
                {' of '}
                {transactions.length} transactions
            </p>

            {isBusy && <p>Saving changes...</p>}
            
            {mutationError && (
                <p role="alert">{mutationError.message}</p>
            )}

            <div className="table-container">

                <table className='transactions-table'>
                    <thead>
                        <tr>
                            <th>Date</th>
                            <th>Description</th>
                            <th>Category</th>
                            <th>Amount</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                </table>

                <tbody>
                    {visibleTransactions.map(transaction => {

                        const category = categories.find(
                            category =>
                                category.id === transaction.categoryId
                        );

                        return (
                            <tr key={transaction.id}>
                                <td>{formatDate(transaction.date)}</td>

                                <td>{transaction.description}</td>

                                <td>
                                    {category?.name ?? 'Unknown'}
                                </td>

                                <td className={
                                    transaction.type === 'income'
                                        ? 'amount-income'
                                        : 'amount-expense'
                                }>
                                    {
                                        transaction.type === 'income'
                                            ? '+'
                                            : '-'
                                    }
                                    {formatCurrency(transaction.amount)}
                                </td>

                                <td>
                                    <button
                                        disabled={isBusy}
                                        onClick={() => 
                                            updateMutation.mutate({
                                                id: transaction.id,
                                                data: {
                                                    amount: 
                                                        transaction.amount + 100
                                                }
                                            })
                                        }
                                    >
                                        Add €1
                                    </button>

                                    <button
                                        disabled={isBusy}
                                        onClick={() => 
                                            deleteMutation.mutate(
                                                transaction.id
                                            )
                                        }
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>

                {visibleTransactions.length === 0 && (
                    <p className="empty-state">
                        No matching transactions.
                    </p>
                )}
            </div>
        </section>
    );
}
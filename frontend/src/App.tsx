import {
    useTransactions,
    useCreateTransaction,
    useUpdateTransaction,
    useDeleteTransaction,
} from './hooks/useTransactions';


function App() {
    const { data: transactions, isPending, isError, error } = 
        useTransactions();

    const createMutation = useCreateTransaction();
    const updateMutation = useUpdateTransaction();
    const deleteMutation = useDeleteTransaction();

    const isBusy =
        createMutation.isPending ||
        updateMutation.isPending ||
        deleteMutation.isPending;

    const mutationError =
        createMutation.error ||
        updateMutation.error ||
        deleteMutation.error;

    if (isPending) {
        return <p>Loading transactions...</p>;
    }

    if (isError) {
        return <p>Error loading transactions: {error.message}</p>;
    }

    return (
        <main style={{ padding: '32px' }}>
            <h1>Finance Dashboard</h1>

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

            {isBusy && <p>Saving changes...</p>}
            
            {mutationError && (
                <p style={{ color: 'red' }}>
                    Error: {mutationError.message}
                </p>
            )}

            <h2>Transactions</h2>

            <p>Total records: {transactions.length}</p>
            
            {transactions.map(transaction => (
                <div 
                    key={transaction.id} 
                    style={{ marginBottom: '16px' }}
                >
                    <strong>
                        {transaction.description}
                    </strong>

                    <p>
                        {transaction.type === 'expense' ? '-' : '+'}
                        €{(transaction.amount / 100).toFixed(2)}
                    </p>

                    <button
                        disabled={isBusy}
                        onClick={() => {
                            updateMutation.mutate({
                                id: transaction.id,
                                data: {
                                    amount: transaction.amount + 100
                                }
                            });
                        }}
                    >
                        Add €1
                    </button>

                    <button
                        disabled={isBusy}
                        onClick={() => {
                            deleteMutation.mutate(transaction.id);
                        }}
                    >
                        Delete
                    </button>
                </div>
            ))}
        </main>
    );
}

export default App;
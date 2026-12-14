import {
    Wallet,
    TrendingUp,
    TrendingDown,
    Percent
} from 'lucide-react';

import { StatCard } from '../components/StatCard';

import { useTransactions } from '../hooks/useTransactions';
import { calculateSummery } from '../utils/finance';
import { formatCurrency } from '../utils/formatters';

export function DashboardPage() {

    const {
        data: transactions,
        isPending,
        isError,
        error,
        refetch
    } = useTransactions();

    if (isPending) {
        return <p>Loading financial data...</p>
    }

    if (isError) {
        return (
            <section>
                <h1>Unable to load financial data</h1>

                <p>{error.message}</p>

                <button onClick={() => refetch()}>
                    Try again
                </button>
            </section>
        );
    }

    const summary = calculateSummery(transactions); // This called 'Derived State'

    // And the small fact that we didn't use here 'Memoization' is an
    // important structure princip: 'Avoid Premature Optimization' 

    return (
        <section>
            <h1>Financial Overview</h1>
            <p>Manage and monitor your finances.</p>

            <div className='stats-grid'>
                <StatCard
                    title="Net balance"
                    value={formatCurrency(summary.balance)}
                    icon={Wallet}
                    variant={summary.balance < 0
                        ? 'negative'
                        : 'default'
                    }
                />

                <StatCard
                    title="Total income"
                    value={formatCurrency(summary.income)}
                    icon={TrendingUp}
                    variant="positive"
                />

                <StatCard
                    title="Total expenses"
                    value={formatCurrency(summary.expenses)}
                    icon={TrendingDown}
                    variant="negative"
                />

                <StatCard
                    title="Savings rate"
                    value={summary.savingsRate === null
                        ? 'N/A'
                        : `${summary.savingsRate.toFixed(1)}%`
                    }
                    icon={Percent}
                />
            </div>
        </section>
    );
}
import {Route, Routes} from 'react-router-dom';

import {DashboardLayout} from './layouts/DashboardLayout';

import {DashboardPage} from './pages/DashboardPage';
import {TransactionsPage} from './pages/TransactionsPage';
import {BudgetsPage} from './pages/BudgetsPage';
import {AnalyticsPage} from './pages/AnalyticsPage';
import {SettingsPage} from './pages/SettingsPage';

export function App() {
    return (
        <Routes>
            <Route path="/" element={<DashboardLayout />}>

                <Route index element={<DashboardPage />} />

                <Route path="transactions" element={<TransactionsPage />} />
                <Route path="budgets" element={<BudgetsPage />} />
                <Route path="analytics" element={<AnalyticsPage />} />
                <Route path="settings" element={<SettingsPage />} />

            </Route>
        </Routes>
    );
}
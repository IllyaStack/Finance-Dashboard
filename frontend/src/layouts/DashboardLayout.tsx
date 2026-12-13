import {Outlet} from 'react-router-dom';

import {Header} from '../components/Header';
import {Sidebar} from '../components/Sidebar';

export function DashboardLayout() {
    return (
        <div className="app-layout">
            <Sidebar />

            <div className="main-layout">
                <Header />

                <main className="page-content">
                    <Outlet />
                </main>
            </div>
        </div>
    );
}
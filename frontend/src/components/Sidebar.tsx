import {NavLink} from 'react-router-dom';

import {
    LayoutDashboard,
    ArrowLeftRight,
    Wallet,
    ChartPie,
    Settings,
    Landmark
} from 'lucide-react';

const navigation = [
    {
        name: 'Overview',
        path: '/',
        icon: LayoutDashboard
    },
    {
        name: 'Transactions',
        path: '/transactions',
        icon: ArrowLeftRight
    },
    {
        name: 'Budgets',
        path: '/budgets',
        icon: Wallet
    },
    {
        name: 'Analytics',
        path: '/analytics',
        icon: ChartPie
    },
    {
        name: 'Settings',
        path: '/settings',
        icon: Settings
    }
];

export function Sidebar() {
    return (
        <aside className="sidebar">
            <div className="sidebar-brand">
                <Landmark size={26} />
                <span>Finance Dashboard</span>
            </div>

            <p className="sidebar-label">
                WORKSPACE
            </p>

            <nav className="sidebar-navigation">
                {navigation.map((item) => (
                    <NavLink
                        key={item.path}
                        to={item.path}
                        end={item.path === '/'}
                        className={({ isActive }) =>
                            `nav-link ${isActive ? 'active' : ''}`
                        }
                    >
                        <item.icon size={20} />
                        <span>{item.name}</span>
                    </NavLink>
                ))}
            </nav>
        </aside>
    )
}
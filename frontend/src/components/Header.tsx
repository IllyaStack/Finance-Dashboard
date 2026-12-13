import {CircleUserRound} from 'lucide-react';

export function Header() {
    return (
        <header className="header">
            <div>
                <span className="header-title">
                    Personal Workspace
                </span>
            </div>

            <div className="header-actions">
                <span>EUR</span>

                <div className="user-avatar">
                    <CircleUserRound size={24} />
                </div>
            </div>
        </header>
    );
}
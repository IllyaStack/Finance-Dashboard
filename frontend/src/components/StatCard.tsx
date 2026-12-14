import type { LucideIcon } from "lucide-react";

interface StatCardProps { // This is component API
    title: string;
    value: string;
    icon: LucideIcon;
    variant?: 'default' | 'positive' | 'negative';
}

export function StatCard({
    title,
    value,
    icon: Icon,
    variant = 'default'
}: StatCardProps) {
    
    return (
        <article className={`stat-card stat-card--${variant}`}>

            <div className="stat-card-header"> 
                <span>{title}</span>

                <Icon size={22}/>
            </div>

            <p className="stat-card-value">
                {value}
            </p>
        </article>
    );
}

// And this whole component (by it's type) called: 'Presentational Component'
// And also bacause he doesn't have his own state, we may call it 'Stateless Component'
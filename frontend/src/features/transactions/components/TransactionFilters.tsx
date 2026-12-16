import type {Category} from '../../../types/category';

import type {
    TransactionFilters as Filters,
    FilterKey
} from '../../../types/transactionFilters';

interface TransactionFiltersProps {
    filters: Filters;
    categories: Category[];
    onFilterChange: (key: FilterKey, value: string) => void; // This is a Callback Props
                                                          // this is an example of so called
                                                          // 'Unidirectional Data Flow' that basicaly
                                                          // transfers not just data but also it's functionality
    onReset: () => void;
}

export function TransactionFilters({
    filters,
    categories,
    onFilterChange,
    onReset
}: TransactionFiltersProps) {

    return(
        <div className='transaction-filters'>

            <input 
                type="search" 
                aria-label="Search transactions"
                placeholder="Search transactions..." 
                value={filters.search}
                onChange={event =>
                    onFilterChange('search', event.target.value)
                } 
            />

            <select 
                aria-label="Transaction type"    
                value={filters.type}
                onChange={event =>
                    onFilterChange('type', event.target.value)
                }
            >
                <option value="all">All types</option>
                <option value="income">Income</option>
                <option value="expense">Expenses</option>
            </select>

            <select
                aria-label="Category"
                value={filters.categoryId}
                onChange={event =>
                    onFilterChange('category', event.target.value)
                }
            >
                <option value="all">All categories</option>
                {categories.map(category => (
                    <option 
                        key={category.id}
                        value={category.id}
                    >
                        {category.name}
                    </option>
                ))}
            </select>

            <select 
                aria-label="Sort transactions"
                value={filters.sort}
                onChange={event =>
                    onFilterChange('sort', event.target.value)
                }
            >
                <option value="newest">Newest first</option>
                <option value="oldest">Oldest first</option>
                <option value="highest">Highest amount</option>
                <option value="lowest">Lowest amount</option>
            </select>

            <button type="button" onClick={onReset}>
                Reset filters
            </button>

        </div>
    );
}
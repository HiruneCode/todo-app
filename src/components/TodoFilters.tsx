import type { FilterType } from '../types';

const filterTypes: FilterType[] = ['all', 'active', 'completed'];

interface TodoFiltersProps {
    filter: FilterType;
    onFilterChange: (filter: FilterType) => void;
    activeCount: number;
}

function TodoFilters({ filter, onFilterChange, activeCount }: TodoFiltersProps) {
    return (
        <div style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: '20px',
            paddingBottom: '10px',
            borderBottom: '2px solid #eee'
        }}>
            <span>Осталось задач: {activeCount}</span>
            <div>
                {filterTypes.map((filterType) => (
                    <button
                        key={filterType}
                        onClick={() => onFilterChange(filterType)}
                        style={{
                            margin: '0 5px',
                            padding: '5px 10px',
                            background: filter === filterType ? '#007bff' : '#f0f0f0',
                            color: filter === filterType ? 'white' : '#333',
                            border: 'none',
                            borderRadius: '4px',
                            cursor: 'pointer'
                        }}
                    >
                        {filterType === 'all' ? 'Все' :
                            filterType === 'active' ? 'Активные' : 'Выполненные'}
                    </button>
                ))}
            </div>
        </div>
    );
}
export default TodoFilters;

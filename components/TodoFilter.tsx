'use client';

import { FilterType } from './TodoApp';

interface TodoFilterProps {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  activeCount: number;
  completedCount: number;
  totalCount: number;
}

export default function TodoFilter({
  filter,
  onFilterChange,
  activeCount,
  completedCount,
  totalCount
}: TodoFilterProps) {
  const filters: { value: FilterType; label: string; count: number }[] = [
    { value: 'all', label: 'All', count: totalCount },
    { value: 'active', label: 'Active', count: activeCount },
    { value: 'completed', label: 'Completed', count: completedCount }
  ];

  return (
    <div className="flex items-center justify-between">
      <div className="flex gap-1">
        {filters.map(f => (
          <button
            key={f.value}
            onClick={() => onFilterChange(f.value)}
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              filter === f.value
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'text-gray-500 hover:text-gray-700 hover:bg-gray-200'
            }`}
          >
            {f.label}
            <span
              className={`ml-2 px-1.5 py-0.5 rounded-full text-xs ${
                filter === f.value ? 'bg-indigo-500 text-white' : 'bg-gray-200 text-gray-600'
              }`}
            >
              {f.count}
            </span>
          </button>
        ))}
      </div>
      <p className="text-sm text-gray-400">
        {activeCount} item{activeCount !== 1 ? 's' : ''} left
      </p>
    </div>
  );
}

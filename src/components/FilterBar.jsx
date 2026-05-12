import React from 'react';

const FILTERS = [
    { key: 'all', label: 'All' },
    { key: 'incomplete', label: 'To Do' },
    { key: 'completed', label: 'Done' },
];

export default function FilterBar({ filter, setFilter, tasks }) {
    const counts = {
        all: tasks.length,
        incomplete: tasks.filter((t) => !t.completed).length,
        completed: tasks.filter((t) => t.completed).length,
    };

    return (
        <div className="flex items-center gap-2 mb-4">
            <span className="text-xs uppercase tracking-widest text-[#8A8780] font-semibold mr-1 shrink-0">
                View
            </span>
            <div className="flex gap-1.5">
                {FILTERS.map(({ key, label }) => {
                    const isActive = filter === key;
                    return (
                        <button
                            key={key}
                            onClick={() => setFilter(key)}
                            className={`
                flex items-center gap-1.5
                px-3.5 py-1.5 rounded-full
                text-xs font-semibold tracking-wide font-display
                border transition-all duration-150
                ${isActive
                                    ? 'bg-[#1A1917] border-[#1A1917] text-white shadow-sm'
                                    : 'bg-white border-[#E5E1DA] text-[#6A6764] hover:border-[#B0ADA8] hover:text-[#1A1917]'
                                }
              `}
                        >
                            {label}
                            <span
                                className={`
                  inline-flex items-center justify-center
                  w-4 h-4 rounded-full text-[0.6rem] font-bold leading-none
                  ${isActive ? 'bg-white/20 text-white' : 'bg-[#F0EDE8] text-[#8A8780]'}
                `}
                            >
                                {counts[key]}
                            </span>
                        </button>
                    );
                })}
            </div>
        </div>
    );
}
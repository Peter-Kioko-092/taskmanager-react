import React from 'react';

const PRIORITY_STYLES = {
  High: { pill: 'bg-[#FDE8E8] text-[#9B2525]', dot: 'bg-[#E24B4A]' },
  Medium: { pill: 'bg-[#FDF4E3] text-[#A36010]', dot: 'bg-[#EF9F27]' },
  Low: { pill: 'bg-[#EAF5EF] text-[#2D7A4E]', dot: 'bg-[#3B9E6A]' },
};

export default function TaskList({ tasks, updateTask, deleteTask }) {
  if (tasks.length === 0) {
    return (
      <div className="text-center py-14 text-[#B0ADA8]">
        <div className="text-4xl mb-3 opacity-50 select-none">✓</div>
        <p className="text-sm font-light tracking-wide">Nothing here yet.</p>
      </div>
    );
  }

  return (
    <ul className="space-y-2.5">
      {tasks.map((task, index) => {
        const pStyle = PRIORITY_STYLES[task.priority] || PRIORITY_STYLES.Medium;

        return (
          <li
            key={index}
            className={`
              flex items-start gap-3
              bg-white border rounded-2xl px-4 py-3.5
              transition-all duration-200
              ${task.completed
                ? 'border-[#E5E1DA] bg-[#F9F7F4] shadow-none'
                : 'border-[#E5E1DA] shadow-sm hover:border-[#C8501A]/30'
              }
            `}
          >
            {/* Custom Checkbox */}
            <button
              onClick={() => updateTask(index, { ...task, completed: !task.completed })}
              aria-label={task.completed ? 'Mark incomplete' : 'Mark complete'}
              className={`
                mt-0.5 w-[22px] h-[22px] shrink-0 rounded-[6px]
                border-2 flex items-center justify-center
                transition-all duration-150
                ${task.completed
                  ? 'bg-[#2D7A4E] border-[#2D7A4E]'
                  : 'bg-white border-[#D5D1CA] hover:border-[#C8501A]'
                }
              `}
            >
              {task.completed && (
                <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor"
                  strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                  <polyline points="20 6 9 17 4 12" />
                </svg>
              )}
            </button>

            {/* Task Content */}
            <div className="flex-1 min-w-0">
              <p className={`text-[0.9375rem] leading-snug transition-colors duration-150 ${task.completed ? 'line-through text-[#B0ADA8]' : 'text-[#1A1917]'
                }`}>
                {task.text}
              </p>

              <div className="flex gap-2 mt-2 flex-wrap">
                {/* Category badge */}
                <span className="text-[0.6875rem] px-2.5 py-0.5 rounded-full bg-[#F0EDE8] text-[#6A6764] font-semibold uppercase tracking-wide">
                  {task.category}
                </span>

                {/* Priority badge */}
                <span className={`text-[0.6875rem] px-2.5 py-0.5 rounded-full font-semibold uppercase tracking-wide flex items-center gap-1 ${pStyle.pill}`}>
                  <span className={`inline-block w-1.5 h-1.5 rounded-full ${pStyle.dot}`} />
                  {task.priority}
                </span>
              </div>
            </div>

            {/* Delete Button */}
            <button
              onClick={() => deleteTask(index)}
              aria-label="Delete task"
              className="
                shrink-0 mt-0.5 w-7 h-7 rounded-lg
                flex items-center justify-center
                text-[#C5C2BC] transition-all duration-150
                hover:bg-[#FDE8E8] hover:text-[#C53030]
              "
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor"
                strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
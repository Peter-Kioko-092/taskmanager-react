import React from 'react';

export default function ProgressTracker({ tasks }) {
  const total = tasks.length;
  const completed = tasks.filter((t) => t.completed).length;
  const incomplete = total - completed;
  const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
  const isDone = percentage === 100 && total > 0;

  return (
    <div className="bg-white border border-[#E5E1DA] rounded-2xl p-5 shadow-sm">

      {/* Top row: percentage + label */}
      <div className="flex items-end justify-between mb-3">
        <div>
          <span className={`text-4xl font-extrabold tracking-tight font-display leading-none ${isDone ? 'text-[#2D7A4E]' : 'text-[#1A1917]'}`}>
            {percentage}%
          </span>
          <p className="text-[0.6875rem] uppercase tracking-widest text-[#8A8780] font-semibold mt-1">
            Overall Progress
          </p>
        </div>
        <span className="text-sm text-[#8A8780] font-light mb-1">
          {completed} of {total} done
        </span>
      </div>

      {/* Progress bar */}
      <div className="h-2 bg-[#F0EDE8] rounded-full overflow-hidden mb-4">
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out ${isDone ? 'bg-[#2D7A4E]' : 'bg-[#C8501A]'}`}
          style={{ width: `${percentage}%` }}
        />
      </div>

      {/* Stat chips */}
      <div className="grid grid-cols-3 gap-2">
        <StatChip value={total} label="Total" color="text-[#1A1917]" bg="bg-[#F5F2EE]" />
        <StatChip value={completed} label="Done" color="text-[#2D7A4E]" bg="bg-[#EAF5EF]" />
        <StatChip value={incomplete} label="Remaining" color="text-[#C8501A]" bg="bg-[#FDF0EB]" />
      </div>

      {/* Completion message */}
      {isDone && (
        <p className="mt-3 text-center text-xs font-semibold text-[#2D7A4E] tracking-wide uppercase">
          🎉 All tasks complete!
        </p>
      )}
    </div>
  );
}

function StatChip({ value, label, color, bg }) {
  return (
    <div className={`${bg} rounded-xl py-2.5 px-3 text-center`}>
      <p className={`text-xl font-extrabold font-display leading-none ${color}`}>{value}</p>
      <p className="text-[0.6375rem] text-[#8A8780] uppercase tracking-widest mt-1 font-medium">{label}</p>
    </div>
  );
}
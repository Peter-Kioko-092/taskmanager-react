'use client'
import React, { useState } from 'react';

export default function TaskForm({ addTask }) {
  const [task, setTask] = useState('');
  const [priority, setPriority] = useState('Medium');
  const [category, setCategory] = useState('General');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!task.trim()) return;
    addTask({ text: task, priority, category, completed: false });
    setTask('');
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white border border-[#E5E1DA] rounded-2xl p-5 shadow-sm space-y-3"
    >
      {/* Input + Button Row */}
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="What needs to be done?"
          value={task}
          onChange={(e) => setTask(e.target.value)}
          className="flex-1 px-4 py-2.5 bg-[#F5F2EE] border border-[#E5E1DA] rounded-xl"
        />
        <button
          type="submit"
          className="
            px-5 py-2.5
            bg-[#C8501A] hover:bg-[#B04415] active:scale-95
            text-white text-sm font-semibold tracking-wide
            rounded-xl transition-all duration-150 shadow-sm
            font-display
          "
        >
          Add
        </button>
      </div>

      {/* Selects Row */}
      <div className="flex gap-2.5">
        <div className="relative flex-1">
          <select
            value={priority}
            onChange={(e) => setPriority(e.target.value)}
            className="
              w-full appearance-none
              bg-[#F5F2EE] border border-[#E5E1DA]
              text-[#4A4845] text-sm rounded-xl
              px-3.5 py-2 pr-8
              focus:outline-none focus:ring-2 focus:ring-[#C8501A]/30 focus:border-[#C8501A]
              transition-all duration-150 cursor-pointer
            "
          >
            <option value="High">🔴 High Priority</option>
            <option value="Medium">🟡 Medium Priority</option>
            <option value="Low">🟢 Low Priority</option>
          </select>
          <ChevronIcon />
        </div>

        <div className="relative flex-1">
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="
              w-full appearance-none
              bg-[#F5F2EE] border border-[#E5E1DA]
              text-[#4A4845] text-sm rounded-xl
              px-3.5 py-2 pr-8
              focus:outline-none focus:ring-2 focus:ring-[#C8501A]/30 focus:border-[#C8501A]
              transition-all duration-150 cursor-pointer
            "
          >
            <option value="General">📋 General</option>
            <option value="Work">💼 Work</option>
            <option value="Personal">🏠 Personal</option>
          </select>
          <ChevronIcon />
        </div>
      </div>
    </form>
  );
}

function ChevronIcon() {
  return (
    <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
      <svg className="w-3.5 h-3.5 text-[#8A8780]" fill="none" stroke="currentColor"
        strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
        <polyline points="6 9 12 15 18 9" />
      </svg>
    </div>
  );
}
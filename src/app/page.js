'use client'
import React, { useEffect, useState } from 'react';
import TaskForm from '@/components/TaskForm';
import TaskList from '@/components/TaskList';
import ProgressTracker from '@/components/ProgressTracker';
import FilterBar from '@/components/FilterBar';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    const savedTasks = localStorage.getItem('tasks');
    if (savedTasks) setTasks(JSON.parse(savedTasks));
    setIsLoaded(true);
  }, []);

  useEffect(() => {
    if (isLoaded) localStorage.setItem('tasks', JSON.stringify(tasks));
  }, [tasks, isLoaded]);

  const addTask = (task) => setTasks([...tasks, task]);

  const updateTask = (index, updatedTask) => {
    const updatedTasks = [...tasks];
    updatedTasks[index] = updatedTask;
    setTasks(updatedTasks);
  };

  const deleteTask = (index) => setTasks(tasks.filter((_, i) => i !== index));

  const filteredTasks = tasks.filter((task) => {
    if (filter === 'completed') return task.completed;
    if (filter === 'incomplete') return !task.completed;
    return true;
  });

  return (
    <div className="min-h-screen bg-[#F5F2EE] py-12 px-4 font-sans">
      <div className="max-w-lg mx-auto">

        {/* Header */}
        <header className="mb-8">
          <div className="flex items-center gap-3 mb-1">
            <div className="w-9 h-9 rounded-xl bg-[#C8501A] flex items-center justify-center shadow-md">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2.2"
                strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24">
                <path d="M9 11l3 3L22 4" />
                <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" />
              </svg>
            </div>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#1A1917] font-display">
              Task Manager
            </h1>
          </div>
          <p className="text-sm text-[#8A8780] ml-12 tracking-wide">
            Organise your day, one task at a time.
          </p>
        </header>

        {/* Task Form */}
        <TaskForm addTask={addTask} />

        {/* Progress Tracker */}
        <div className="my-6">
          <ProgressTracker tasks={tasks} />
        </div>

        {/* Filter Bar */}
        <FilterBar filter={filter} setFilter={setFilter} tasks={tasks} />

        {/* Task List */}
        <TaskList
          tasks={filteredTasks}
          updateTask={(filteredIndex, updatedTask) => {
            const originalIndex = tasks.indexOf(filteredTasks[filteredIndex]);
            updateTask(originalIndex, updatedTask);
          }}
          deleteTask={(filteredIndex) => {
            const originalIndex = tasks.indexOf(filteredTasks[filteredIndex]);
            deleteTask(originalIndex);
          }}
        />
      </div>
    </div>
  );
}
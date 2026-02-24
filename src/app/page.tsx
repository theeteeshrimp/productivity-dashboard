'use client';

import { useState, useEffect } from 'react';
import { Timer, CheckSquare, Calendar, BookOpen, Focus, BarChart3 } from 'lucide-react';
import PomodoroTimer from '@/components/PomodoroTimer';
import TaskManager from '@/components/TaskManager';
import HabitTracker from '@/components/HabitTracker';
import Notes from '@/components/Notes';
import FocusMode from '@/components/FocusMode';
import Stats from '@/components/Stats';

type Tab = 'timer' | 'tasks' | 'habits' | 'notes' | 'focus' | 'stats';

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>('timer');
  const [darkMode, setDarkMode] = useState(true);

  useEffect(() => {
    const saved = localStorage.getItem('darkMode');
    if (saved !== null) setDarkMode(saved === 'true');
  }, []);

  useEffect(() => {
    localStorage.setItem('darkMode', darkMode.toString());
  }, [darkMode]);

  const tabs = [
    { id: 'timer', label: 'Timer', icon: Timer },
    { id: 'tasks', label: 'Tasks', icon: CheckSquare },
    { id: 'habits', label: 'Habits', icon: Calendar },
    { id: 'notes', label: 'Notes', icon: BookOpen },
    { id: 'focus', label: 'Focus', icon: Focus },
    { id: 'stats', label: 'Stats', icon: BarChart3 },
  ] as const;

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors">
        {/* Header */}
        <header className="bg-white dark:bg-gray-800 shadow-sm border-b border-gray-200 dark:border-gray-700">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between items-center h-16">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
                📊 Productivity Dashboard
              </h1>
              <button
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-lg bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300"
              >
                {darkMode ? '☀️' : '🌙'}
              </button>
            </div>
          </div>
        </header>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col lg:flex-row gap-8">
            {/* Sidebar */}
            <nav className="lg:w-64 flex-shrink-0">
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
                {tabs.map((tab) => {
                  const Icon = tab.icon;
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id as Tab)}
                      className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-colors ${
                        activeTab === tab.id
                          ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 border-r-4 border-blue-600'
                          : 'text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700/50'
                      }`}
                    >
                      <Icon size={20} />
                      <span className="font-medium">{tab.label}</span>
                    </button>
                  );
                })}
              </div>
            </nav>

            {/* Main Content */}
            <main className="flex-1">
              <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
                {activeTab === 'timer' && <PomodoroTimer />}
                {activeTab === 'tasks' && <TaskManager />}
                {activeTab === 'habits' && <HabitTracker />}
                {activeTab === 'notes' && <Notes />}
                {activeTab === 'focus' && <FocusMode />}
                {activeTab === 'stats' && <Stats />}
              </div>
            </main>
          </div>
        </div>
      </div>
    </div>
  );
}

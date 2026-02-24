'use client';

import { useState, useEffect } from 'react';
import { CheckCircle, Clock, Calendar, Target } from 'lucide-react';

export default function Stats() {
  const [stats, setStats] = useState({
    tasksCompleted: 0,
    totalTasks: 0,
    pomodoroSessions: 0,
    pomodoroMinutes: 0,
    habitsTracked: 0,
    notesCreated: 0,
  });

  useEffect(() => {
    // Load all data from localStorage
    const tasks = JSON.parse(localStorage.getItem('tasks') || '[]');
    const habits = JSON.parse(localStorage.getItem('habits') || '[]');
    const notes = JSON.parse(localStorage.getItem('notes') || '[]');
    
    const completedTasks = tasks.filter((t: any) => t.completed).length;
    const totalHabitCompletions = habits.reduce((acc: number, h: any) => 
      acc + h.completedDates.length, 0
    );

    setStats({
      tasksCompleted: completedTasks,
      totalTasks: tasks.length,
      pomodoroSessions: parseInt(localStorage.getItem('pomodoroSessions') || '0'),
      pomodoroMinutes: parseInt(localStorage.getItem('pomodoroSessions') || '0') * 25,
      habitsTracked: totalHabitCompletions,
      notesCreated: notes.length,
    });
  }, []);

  const StatCard = ({ icon: Icon, label, value, color }: any) => (
    <div className="bg-gray-50 dark:bg-gray-700/50 p-6 rounded-xl">
      <div className={`w-12 h-12 rounded-lg ${color} flex items-center justify-center mb-4`>
        <Icon size={24} className="text-white" />
      </div>
      <div className="text-3xl font-bold text-gray-900 dark:text-white mb-1">{value}</div>
      <div className="text-gray-600 dark:text-gray-400">{label}</div>
    </div>
  );

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        📊 Your Stats
      </h2>

      <div className="grid grid-cols-2 gap-4">
        <StatCard
          icon={CheckCircle}
          label="Tasks Completed"
          value={`${stats.tasksCompleted}/${stats.totalTasks}`}
          color="bg-green-500"
        />
        
        <StatCard
          icon={Clock}
          label="Focus Minutes"
          value={stats.pomodoroMinutes}
          color="bg-blue-500"
        />
        
        <StatCard
          icon={Calendar}
          label="Habit Completions"
          value={stats.habitsTracked}
          color="bg-orange-500"
        />
        
        <StatCard
          icon={Target}
          label="Pomodoro Sessions"
          value={stats.pomodoroSessions}
          color="bg-purple-500"
        />
      </div>

      <div className="mt-8 p-6 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl text-white">
        <h3 className="text-xl font-bold mb-2">🎉 Keep it up!</h3>
        <p>You're making great progress. Consistency is key to achieving your goals!</p>
      </div>
    </div>
  );
}

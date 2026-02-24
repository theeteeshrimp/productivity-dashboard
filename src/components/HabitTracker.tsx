'use client';

import { useState, useEffect } from 'react';
import { Check, Flame, Plus, Trash2 } from 'lucide-react';

interface Habit {
  id: number;
  name: string;
  color: string;
  completedDates: string[];
}

const COLORS = [
  'bg-red-500', 'bg-orange-500', 'bg-yellow-500', 'bg-green-500',
  'bg-blue-500', 'bg-indigo-500', 'bg-purple-500', 'bg-pink-500',
];

export default function HabitTracker() {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [newHabit, setNewHabit] = useState('');
  const [selectedColor, setSelectedColor] = useState(COLORS[0]);

  useEffect(() => {
    const saved = localStorage.getItem('habits');
    if (saved) setHabits(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('habits', JSON.stringify(habits));
  }, [habits]);

  const addHabit = () => {
    if (!newHabit.trim()) return;
    const habit: Habit = {
      id: Date.now(),
      name: newHabit,
      color: selectedColor,
      completedDates: [],
    };
    setHabits([...habits, habit]);
    setNewHabit('');
  };

  const toggleHabit = (id: number, date: string) => {
    setHabits(habits.map(h => {
      if (h.id !== id) return h;
      const dates = h.completedDates.includes(date)
        ? h.completedDates.filter(d => d !== date)
        : [...h.completedDates, date];
      return { ...h, completedDates: dates };
    }));
  };

  const deleteHabit = (id: number) => {
    setHabits(habits.filter(h => h.id !== id));
  };

  const getLast7Days = () => {
    const days = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      days.push(d.toISOString().split('T')[0]);
    }
    return days;
  };

  const getStreak = (habit: Habit) => {
    const today = new Date().toISOString().split('T')[0];
    let streak = 0;
    let checkDate = new Date();
    
    while (true) {
      const dateStr = checkDate.toISOString().split('T')[0];
      if (habit.completedDates.includes(dateStr)) {
        streak++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else if (dateStr === today && streak === 0) {
        checkDate.setDate(checkDate.getDate() - 1);
      } else {
        break;
      }
    }
    return streak;
  };

  const last7Days = getLast7Days();
  const dayLabels = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

  return (
    <div>
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        Habit Tracker
      </h2>

      {/* Add Habit */}
      <div className="mb-6 p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
        <div className="flex gap-2 mb-3">
          <input
            type="text"
            value={newHabit}
            onChange={(e) => setNewHabit(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addHabit()}
            placeholder="New habit..."
            className="flex-1 p-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          />
          <button
            onClick={addHabit}
            className="p-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            <Plus size={20} />
          </button>
        </div>
        <div className="flex gap-2 flex-wrap">
          {COLORS.map((color) => (
            <button
              key={color}
              onClick={() => setSelectedColor(color)}
              className={`w-8 h-8 rounded-full ${color} transition-transform ${
                selectedColor === color ? 'scale-125 ring-2 ring-offset-2 ring-gray-400' : ''
              }`}
            />
          ))}
        </div>
      </div>

      {/* Habits List */}
      <div className="space-y-4">
        {habits.map((habit) => (
          <div
            key={habit.id}
            className="p-4 bg-white dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600"
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className={`w-4 h-4 rounded-full ${habit.color}`} />
                <span className="font-medium text-gray-900 dark:text-white">{habit.name}</span>
              </div>
              
              <div className="flex items-center gap-3">
                <div className="flex items-center gap-1 text-orange-500">
                  <Flame size={18} />
                  <span className="font-bold">{getStreak(habit)}</span>
                </div>
                
                <button
                  onClick={() => deleteHabit(habit.id)}
                  className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
            
            {/* Week Grid */}
            <div className="flex gap-2">
              {last7Days.map((date, i) => {
                const isCompleted = habit.completedDates.includes(date);
                const isToday = date === new Date().toISOString().split('T')[0];
                
                return (
                  <button
                    key={date}
                    onClick={() => toggleHabit(habit.id, date)}
                    className={`flex-1 aspect-square rounded-lg flex flex-col items-center justify-center gap-1 transition-all ${
                      isCompleted
                        ? `${habit.color} text-white`
                        : 'bg-gray-100 dark:bg-gray-600 hover:bg-gray-200 dark:hover:bg-gray-500'
                    } ${isToday ? 'ring-2 ring-blue-500' : ''}`}
                  >
                    <span className="text-xs opacity-70">{dayLabels[new Date(date).getDay()]}</span>
                    {isCompleted && <Check size={16} />}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
        
        {habits.length === 0 && (
          <div className="text-center py-12 text-gray-500 dark:text-gray-400">
            <p>No habits yet. Create one above! 🎯</p>
          </div>
        )}
      </div>
    </div>
  );
}

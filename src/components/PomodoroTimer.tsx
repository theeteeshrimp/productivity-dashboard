'use client';

import { useState, useEffect, useCallback } from 'react';
import { Play, Pause, RotateCcw, Settings } from 'lucide-react';

const DEFAULT_TIMES = {
  work: 25 * 60,
  shortBreak: 5 * 60,
  longBreak: 15 * 60,
};

export default function PomodoroTimer() {
  const [timeLeft, setTimeLeft] = useState(DEFAULT_TIMES.work);
  const [isActive, setIsActive] = useState(false);
  const [mode, setMode] = useState<'work' | 'shortBreak' | 'longBreak'>('work');
  const [sessions, setSessions] = useState(0);
  const [showSettings, setShowSettings] = useState(false);
  const [customTimes, setCustomTimes] = useState(DEFAULT_TIMES);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
      if (mode === 'work') {
        setSessions((s) => s + 1);
      }
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft, mode]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const switchMode = (newMode: 'work' | 'shortBreak' | 'longBreak') => {
    setMode(newMode);
    setTimeLeft(customTimes[newMode]);
    setIsActive(false);
  };

  const reset = () => {
    setIsActive(false);
    setTimeLeft(customTimes[mode]);
  };

  const progress = ((customTimes[mode] - timeLeft) / customTimes[mode]) * 100;

  return (
    <div className="text-center">
      <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">
        Pomodoro Timer
      </h2>

      {/* Mode Tabs */}
      <div className="flex justify-center gap-2 mb-8">
        {(['work', 'shortBreak', 'longBreak'] as const).map((m) => (
          <button
            key={m}
            onClick={() => switchMode(m)}
            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
              mode === m
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
            }`}
          >
            {m === 'work' ? '🍅 Work' : m === 'shortBreak' ? '☕ Short Break' : '🌴 Long Break'}
          </button>
        ))}
      </div>

      {/* Timer Display */}
      <div className="relative w-72 h-72 mx-auto mb-8">
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="144"
            cy="144"
            r="130"
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            className="text-gray-200 dark:text-gray-700"
          />
          <circle
            cx="144"
            cy="144"
            r="130"
            stroke="currentColor"
            strokeWidth="8"
            fill="transparent"
            strokeDasharray={`${2 * Math.PI * 130}`}
            strokeDashoffset={`${2 * Math.PI * 130 * (1 - progress / 100)}`}
            className={`${
              mode === 'work' ? 'text-red-500' : 'text-green-500'
            } transition-all duration-1000`}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <div className="text-6xl font-bold text-gray-900 dark:text-white">
            {formatTime(timeLeft)}
          </div>
          <div className="text-gray-500 dark:text-gray-400 mt-2">
            {isActive ? 'Running' : 'Paused'}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex justify-center gap-4 mb-6">
        <button
          onClick={() => setIsActive(!isActive)}
          className={`p-4 rounded-full text-white transition-colors ${
            isActive ? 'bg-yellow-500 hover:bg-yellow-600' : 'bg-green-500 hover:bg-green-600'
          }`}
        >
          {isActive ? <Pause size={24} /> : <Play size={24} />}
        </button>
        
        <button
          onClick={reset}
          className="p-4 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
        >
          <RotateCcw size={24} />
        </button>
        
        <button
          onClick={() => setShowSettings(!showSettings)}
          className="p-4 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors"
        >
          <Settings size={24} />
        </button>
      </div>

      {/* Session Counter */}
      <div className="text-gray-600 dark:text-gray-400">
        Sessions completed: <span className="font-bold text-blue-600">{sessions}</span>
      </div>

      {/* Settings */}
      {showSettings && (
        <div className="mt-6 p-4 bg-gray-50 dark:bg-gray-700 rounded-lg">
          <h3 className="font-medium mb-4 text-gray-900 dark:text-white">Timer Settings (minutes)</h3>
          <div className="flex gap-4 justify-center">
            <div>
              <label className="block text-sm text-gray-600 dark:text-gray-400 mb-1">Work</label>
              <input
                type="number"
                value={customTimes.work / 60}
                onChange={(e) => {
                  const mins = parseInt(e.target.value) || 25;
                  setCustomTimes({ ...customTimes, work: mins * 60 });
                  if (mode === 'work' && !isActive) setTimeLeft(mins * 60);
                }}
                className="w-20 p-2 rounded border dark:bg-gray-600 dark:border-gray-500 text-center"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-600 dark:text-gray-400 mb-1">Short</label>
              <input
                type="number"
                value={customTimes.shortBreak / 60}
                onChange={(e) => {
                  const mins = parseInt(e.target.value) || 5;
                  setCustomTimes({ ...customTimes, shortBreak: mins * 60 });
                }}
                className="w-20 p-2 rounded border dark:bg-gray-600 dark:border-gray-500 text-center"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-600 dark:text-gray-400 mb-1">Long</label>
              <input
                type="number"
                value={customTimes.longBreak / 60}
                onChange={(e) => {
                  const mins = parseInt(e.target.value) || 15;
                  setCustomTimes({ ...customTimes, longBreak: mins * 60 });
                }}
                className="w-20 p-2 rounded border dark:bg-gray-600 dark:border-gray-500 text-center"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

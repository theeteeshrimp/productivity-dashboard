'use client';

import { useState, useEffect } from 'react';
import { Play, Pause, RotateCcw, Quote } from 'lucide-react';

const QUOTES = [
  "Focus on being productive instead of busy. - Tim Ferriss",
  "The secret of getting ahead is getting started. - Mark Twain",
  "It's not that I'm so smart, it's just that I stay with problems longer. - Albert Einstein",
  "Productivity is being able to do things that you were never able to do before. - Franz Kafka",
  "Your mind is for having ideas, not holding them. - David Allen",
];

export default function FocusMode() {
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isActive, setIsActive] = useState(false);
  const [quote, setQuote] = useState(QUOTES[0]);

  useEffect(() => {
    setQuote(QUOTES[Math.floor(Math.random() * QUOTES.length)]);
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isActive && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsActive(false);
    }
    return () => clearInterval(interval);
  }, [isActive, timeLeft]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const reset = () => {
    setIsActive(false);
    setTimeLeft(25 * 60);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[500px]">
      <div className="text-center">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-8">
          🎯 Focus Mode
        </h2>

        {/* Timer */}
        <div className="text-8xl font-bold text-gray-900 dark:text-white mb-8 tabular-nums">
          {formatTime(timeLeft)}
        </div>

        {/* Controls */}
        <div className="flex gap-4 mb-12">
          <button
            onClick={() => setIsActive(!isActive)}
            className={`p-6 rounded-full text-white transition-transform hover:scale-110 ${
              isActive ? 'bg-yellow-500 hover:bg-yellow-600' : 'bg-green-500 hover:bg-green-600'
            }`}
          >
            {isActive ? <Pause size={32} /> : <Play size={32} />}
          </button>
          
          <button
            onClick={reset}
            className="p-6 rounded-full bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600 transition-transform hover:scale-110"
          >
            <RotateCcw size={32} />
          </button>
        </div>

        {/* Quote */}
        <div className="max-w-md mx-auto p-6 bg-gray-50 dark:bg-gray-700/50 rounded-xl">
          <Quote size={24} className="text-gray-400 mb-2" />
          <p className="text-gray-700 dark:text-gray-300 italic">{quote}</p>
        </div>

        <p className="mt-8 text-gray-500 dark:text-gray-400">
          {isActive ? 'Stay focused! You got this 💪' : 'Ready to focus?'}
        </p>
      </div>
    </div>
  );
}

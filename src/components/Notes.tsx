'use client';

import { useState, useEffect } from 'react';
import { Save, Trash2, FileText } from 'lucide-react';

interface Note {
  id: number;
  title: string;
  content: string;
  updatedAt: number;
}

export default function Notes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [activeNote, setActiveNote] = useState<number | null>(null);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('notes');
    if (saved) {
      const parsed = JSON.parse(saved);
      setNotes(parsed);
      if (parsed.length > 0) {
        setActiveNote(parsed[0].id);
        setTitle(parsed[0].title);
        setContent(parsed[0].content);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes));
  }, [notes]);

  const createNote = () => {
    const note: Note = {
      id: Date.now(),
      title: 'New Note',
      content: '',
      updatedAt: Date.now(),
    };
    setNotes([note, ...notes]);
    setActiveNote(note.id);
    setTitle(note.title);
    setContent(note.content);
  };

  const updateNote = () => {
    if (activeNote === null) return;
    setNotes(notes.map(n => 
      n.id === activeNote 
        ? { ...n, title, content, updatedAt: Date.now() }
        : n
    ));
  };

  const deleteNote = (id: number) => {
    setNotes(notes.filter(n => n.id !== id));
    if (activeNote === id) {
      setActiveNote(null);
      setTitle('');
      setContent('');
    }
  };

  const selectNote = (note: Note) => {
    setActiveNote(note.id);
    setTitle(note.title);
    setContent(note.content);
  };

  return (
    <div className="flex h-[600px] gap-4">
      {/* Sidebar */}
      <div className="w-64 flex-shrink-0 bg-gray-50 dark:bg-gray-700/50 rounded-lg p-4 overflow-y-auto">
        <button
          onClick={createNote}
          className="w-full p-3 mb-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          + New Note
        </button>

        <div className="space-y-2">
          {notes.map((note) => (
            <div
              key={note.id}
              onClick={() => selectNote(note)}
              className={`p-3 rounded-lg cursor-pointer transition-colors ${
                activeNote === note.id
                  ? 'bg-blue-100 dark:bg-blue-900/30 border-l-4 border-blue-600'
                  : 'bg-white dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600'
              }`}
            >
              <div className="flex items-center gap-2">
                <FileText size={16} className="text-gray-400" />
                <span className="font-medium truncate">{note.title || 'Untitled'}</span>
              </div>
              <div className="text-xs text-gray-500 mt-1">
                {new Date(note.updatedAt).toLocaleDateString()}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Editor */}
      <div className="flex-1 flex flex-col">
        {activeNote ? (
          <>
            <div className="flex items-center gap-4 mb-4">
              <input
                type="text"
                value={title}
                onChange={(e) => { setTitle(e.target.value); updateNote(); }}
                placeholder="Note title..."
                className="flex-1 text-xl font-bold bg-transparent border-none outline-none text-gray-900 dark:text-white placeholder-gray-400"
              />
              
              <button
                onClick={() => activeNote && deleteNote(activeNote)}
                className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/30 rounded-lg"
              >
                <Trash2 size={18} />
              </button>
            </div>

            <textarea
              value={content}
              onChange={(e) => { setContent(e.target.value); updateNote(); }}
              placeholder="Start writing..."
              className="flex-1 p-4 bg-white dark:bg-gray-700 rounded-lg border border-gray-200 dark:border-gray-600 resize-none outline-none text-gray-900 dark:text-white"
            />
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center text-gray-400">
            <p>Select a note or create a new one</p>
          </div>
        )}
      </div>
    </div>
  );
}

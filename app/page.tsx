'use client';

import { useState } from 'react';

interface AgendaItem {
  id: number;
  title: string;
  time: string;
  duration: string;
  description: string;
  completed: boolean;
}

export default function Home() {
  const [items, setItems] = useState<AgendaItem[]>([
    {
      id: 1,
      title: 'Hyrje dhe mirëseardhje',
      time: '09:00',
      duration: '5 min',
      description: 'Prezantimi i pjesëmarrësve dhe qëllimi i videos',
      completed: false,
    },
    {
      id: 2,
      title: 'Tema kryesore',
      time: '09:05',
      duration: '15 min',
      description: 'Diskutimi i temës kryesore të videos',
      completed: false,
    },
    {
      id: 3,
      title: 'Demonstrimi praktik',
      time: '09:20',
      duration: '20 min',
      description: 'Shembuj dhe demonstrime praktike',
      completed: false,
    },
    {
      id: 4,
      title: 'Pyetje dhe përgjigje',
      time: '09:40',
      duration: '10 min',
      description: 'Koha për pyetje nga audienca',
      completed: false,
    },
    {
      id: 5,
      title: 'Mbyllje dhe përfundim',
      time: '09:50',
      duration: '5 min',
      description: 'Përmbledhje dhe falënderime',
      completed: false,
    },
  ]);

  const [newItem, setNewItem] = useState({
    title: '',
    time: '',
    duration: '',
    description: '',
  });

  const [isRecording, setIsRecording] = useState(false);
  const [currentTime, setCurrentTime] = useState('00:00:00');

  const toggleComplete = (id: number) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, completed: !item.completed } : item
    ));
  };

  const deleteItem = (id: number) => {
    setItems(items.filter(item => item.id !== id));
  };

  const addItem = () => {
    if (newItem.title && newItem.time && newItem.duration) {
      setItems([...items, {
        id: Date.now(),
        ...newItem,
        completed: false,
      }]);
      setNewItem({ title: '', time: '', duration: '', description: '' });
    }
  };

  const toggleRecording = () => {
    setIsRecording(!isRecording);
    if (!isRecording) {
      let seconds = 0;
      const interval = setInterval(() => {
        seconds++;
        const hrs = Math.floor(seconds / 3600);
        const mins = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;
        setCurrentTime(
          `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`
        );
      }, 1000);
      (window as any).recordingInterval = interval;
    } else {
      clearInterval((window as any).recordingInterval);
    }
  };

  const totalDuration = items.reduce((acc, item) => {
    const mins = parseInt(item.duration.split(' ')[0]) || 0;
    return acc + mins;
  }, 0);

  const completedItems = items.filter(item => item.completed).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-blue-50 dark:from-gray-900 dark:to-gray-800 p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 dark:text-white mb-2">
            🎬 Video Agjenda
          </h1>
          <p className="text-gray-600 dark:text-gray-300">
            Menaxho agjendën e videos tënde profesionale
          </p>
        </header>

        {/* Recording Controls */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <button
                onClick={toggleRecording}
                className={`px-6 py-3 rounded-lg font-semibold text-white transition-all ${
                  isRecording
                    ? 'bg-red-500 hover:bg-red-600 animate-pulse'
                    : 'bg-green-500 hover:bg-green-600'
                }`}
              >
                {isRecording ? '⏸ Ndalo Regjistrimin' : '▶ Fillo Regjistrimin'}
              </button>
              <div className="text-2xl font-mono font-bold text-gray-800 dark:text-white">
                {currentTime}
              </div>
            </div>
            <div className="flex gap-4 text-sm">
              <div className="bg-blue-100 dark:bg-blue-900 px-4 py-2 rounded-lg">
                <span className="font-semibold text-blue-800 dark:text-blue-200">
                  Kohëzgjatja totale: {totalDuration} min
                </span>
              </div>
              <div className="bg-green-100 dark:bg-green-900 px-4 py-2 rounded-lg">
                <span className="font-semibold text-green-800 dark:text-green-200">
                  Përfunduar: {completedItems}/{items.length}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Agenda Items */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6 mb-6">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
            Agjenda e Videos
          </h2>
          <div className="space-y-3">
            {items.map((item, index) => (
              <div
                key={item.id}
                className={`border-2 rounded-lg p-4 transition-all ${
                  item.completed
                    ? 'bg-green-50 dark:bg-green-900/20 border-green-300 dark:border-green-700'
                    : 'bg-white dark:bg-gray-700 border-gray-200 dark:border-gray-600'
                }`}
              >
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 rounded-full bg-purple-500 text-white flex items-center justify-center font-bold">
                      {index + 1}
                    </div>
                  </div>
                  <div className="flex-grow">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className={`text-xl font-semibold ${
                        item.completed
                          ? 'line-through text-gray-500 dark:text-gray-400'
                          : 'text-gray-800 dark:text-white'
                      }`}>
                        {item.title}
                      </h3>
                    </div>
                    <div className="flex gap-4 text-sm text-gray-600 dark:text-gray-300 mb-2">
                      <span className="flex items-center gap-1">
                        🕐 {item.time}
                      </span>
                      <span className="flex items-center gap-1">
                        ⏱ {item.duration}
                      </span>
                    </div>
                    <p className="text-gray-700 dark:text-gray-300">{item.description}</p>
                  </div>
                  <div className="flex-shrink-0 flex gap-2">
                    <button
                      onClick={() => toggleComplete(item.id)}
                      className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                        item.completed
                          ? 'bg-gray-300 dark:bg-gray-600 text-gray-700 dark:text-gray-300'
                          : 'bg-green-500 hover:bg-green-600 text-white'
                      }`}
                    >
                      {item.completed ? '↩ Rikthe' : '✓ Përfundo'}
                    </button>
                    <button
                      onClick={() => deleteItem(item.id)}
                      className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition-all"
                    >
                      🗑
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Add New Item */}
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg p-6">
          <h2 className="text-2xl font-bold text-gray-800 dark:text-white mb-4">
            Shto Pikë të Re në Agjendë
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
            <input
              type="text"
              placeholder="Titulli"
              value={newItem.title}
              onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
              className="px-4 py-2 border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:border-purple-500 focus:outline-none dark:bg-gray-700 dark:text-white"
            />
            <input
              type="time"
              value={newItem.time}
              onChange={(e) => setNewItem({ ...newItem, time: e.target.value })}
              className="px-4 py-2 border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:border-purple-500 focus:outline-none dark:bg-gray-700 dark:text-white"
            />
            <input
              type="text"
              placeholder="Kohëzgjatja (p.sh. 10 min)"
              value={newItem.duration}
              onChange={(e) => setNewItem({ ...newItem, duration: e.target.value })}
              className="px-4 py-2 border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:border-purple-500 focus:outline-none dark:bg-gray-700 dark:text-white"
            />
            <input
              type="text"
              placeholder="Përshkrimi"
              value={newItem.description}
              onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
              className="px-4 py-2 border-2 border-gray-300 dark:border-gray-600 rounded-lg focus:border-purple-500 focus:outline-none dark:bg-gray-700 dark:text-white"
            />
          </div>
          <button
            onClick={addItem}
            className="w-full px-6 py-3 bg-purple-500 hover:bg-purple-600 text-white rounded-lg font-semibold transition-all"
          >
            ➕ Shto në Agjendë
          </button>
        </div>
      </div>
    </div>
  );
}

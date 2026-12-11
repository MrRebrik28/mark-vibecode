import React, { useState, useEffect, useRef } from 'react';
import { Pin, Sun, Plus, Trash2, Download, X, Clock, Check, GripHorizontal } from 'lucide-react';

interface PlannerTask {
  id: number;
  text: string;
  done: boolean;
  reminder?: string;
}

interface FloatingPlannerProps {
  isOpen: boolean;
  onClose: () => void;
}

const OPACITY_STEPS = [1, 0.88, 0.72];

const INITIAL_TASKS: PlannerTask[] = [
  { id: 1, text: 'Закрепить окно поверх браузера (Ctrl + T)', done: true },
  { id: 2, text: 'Попробовать сменить прозрачность до 72%', done: false },
  { id: 3, text: 'Проверить сборку сайта и выложить на хостинг', done: false, reminder: '16:30' },
];

export const FloatingPlanner: React.FC<FloatingPlannerProps> = ({ isOpen, onClose }) => {
  const [tasks, setTasks] = useState<PlannerTask[]>(() => {
    try {
      const saved = localStorage.getItem('mark_demo_planner_tasks');
      return saved ? JSON.parse(saved) : INITIAL_TASKS;
    } catch {
      return INITIAL_TASKS;
    }
  });
  const [notes, setNotes] = useState<string>(() => {
    try {
      return (
        localStorage.getItem('mark_demo_planner_notes') ||
        'Быстрый стикер:\n— Код курса в закрепе: MARK2026\n— Старт первого потока: 20.12 (299 ₽)'
      );
    } catch {
      return '';
    }
  });
  const [activeTab, setActiveTab] = useState<'tasks' | 'notes'>('tasks');
  const [isPinned, setIsPinned] = useState(true);
  const [opacityIndex, setOpacityIndex] = useState(0);
  const [input, setInput] = useState('');
  const [withReminder, setWithReminder] = useState(false);

  const [pos, setPos] = useState<{ x: number; y: number }>({ x: 24, y: 92 });
  const dragRef = useRef<{ dragging: boolean; startX: number; startY: number; origX: number; origY: number }>({
    dragging: false,
    startX: 0,
    startY: 0,
    origX: 0,
    origY: 0,
  });

  useEffect(() => {
    if (typeof window !== 'undefined' && window.innerWidth > 900) {
      setPos({ x: window.innerWidth - 396, y: 96 });
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('mark_demo_planner_tasks', JSON.stringify(tasks));
    } catch {
      // ignore storage errors
    }
  }, [tasks]);

  useEffect(() => {
    try {
      localStorage.setItem('mark_demo_planner_notes', notes);
    } catch {
      // ignore storage errors
    }
  }, [notes]);

  useEffect(() => {
    const handlePointerMove = (e: PointerEvent) => {
      if (!dragRef.current.dragging) return;
      const dx = e.clientX - dragRef.current.startX;
      const dy = e.clientY - dragRef.current.startY;
      const maxX = Math.max(12, window.innerWidth - 360);
      const maxY = Math.max(60, window.innerHeight - 120);
      setPos({
        x: Math.min(maxX, Math.max(12, dragRef.current.origX + dx)),
        y: Math.min(maxY, Math.max(64, dragRef.current.origY + dy)),
      });
    };
    const handlePointerUp = () => {
      dragRef.current.dragging = false;
    };
    window.addEventListener('pointermove', handlePointerMove);
    window.addEventListener('pointerup', handlePointerUp);
    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerup', handlePointerUp);
    };
  }, []);

  if (!isOpen) return null;

  const currentOpacity = OPACITY_STEPS[opacityIndex];
  const doneCount = tasks.filter((t) => t.done).length;
  const pct = tasks.length > 0 ? Math.round((doneCount / tasks.length) * 100) : 0;

  const addTask = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    setTasks((prev) => [
      ...prev,
      {
        id: Date.now(),
        text: trimmed,
        done: false,
        reminder: withReminder ? '+15 мин' : undefined,
      },
    ]);
    setInput('');
    setWithReminder(false);
  };

  const toggleTask = (id: number) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const removeTask = (id: number) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const clearDone = () => {
    setTasks((prev) => prev.filter((t) => !t.done));
  };

  return (
    <div
      style={{
        left: `${pos.x}px`,
        top: `${pos.y}px`,
        opacity: currentOpacity,
      }}
      className="fixed z-50 w-[348px] max-w-[calc(100vw-24px)] rounded-2xl bg-[#18181b] text-[#f4f4f5] shadow-[0_24px_60px_rgba(0,0,0,0.32)] border border-[#3f3f46] select-none transition-opacity duration-200 overflow-hidden"
    >
      {/* Window Titlebar (Draggable) */}
      <div
        onPointerDown={(e) => {
          dragRef.current = {
            dragging: true,
            startX: e.clientX,
            startY: e.clientY,
            origX: pos.x,
            origY: pos.y,
          };
        }}
        className="flex items-center justify-between px-3.5 py-2.5 bg-[#202024] border-b border-[#2e2e34] cursor-grab active:cursor-grabbing"
      >
        <div className="flex items-center gap-2 text-xs font-medium text-[#a1a1aa]">
          <GripHorizontal className="w-3.5 h-3.5 text-[#71717a]" />
          <span>Рабочий Планер • Живое демо</span>
        </div>
        <button
          onClick={onClose}
          title="Свернуть демо-окно"
          className="p-1 rounded-md text-[#a1a1aa] hover:text-white hover:bg-[#323238] transition-colors cursor-pointer"
        >
          <X className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* App Header */}
      <div className="px-3.5 pt-3 pb-2 flex items-center justify-between gap-2">
        <div className="text-sm font-semibold tracking-tight">Планер • Сегодня</div>
        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setIsPinned((v) => !v)}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-medium transition-colors cursor-pointer ${
              isPinned
                ? 'bg-[#0284c7] text-white'
                : 'bg-[#27272a] text-[#a1a1aa] hover:bg-[#323238]'
            }`}
          >
            <Pin className="w-3 h-3" />
            {isPinned ? 'Закреплено' : 'Закрепить'}
          </button>
          <button
            onClick={() => setOpacityIndex((i) => (i + 1) % OPACITY_STEPS.length)}
            title="Переключить прозрачность окна (100% / 88% / 72%)"
            className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[11px] font-medium bg-[#27272a] text-[#d4d4d8] hover:bg-[#323238] transition-colors cursor-pointer"
          >
            <Sun className="w-3 h-3 text-[#a1a1aa]" />
            {Math.round(currentOpacity * 100)}%
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="px-3.5 pb-2.5 flex items-center gap-1.5 border-b border-[#27272a]">
        <button
          onClick={() => setActiveTab('tasks')}
          className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
            activeTab === 'tasks'
              ? 'bg-[#27272a] text-white'
              : 'text-[#a1a1aa] hover:text-white'
          }`}
        >
          Задачи на день
        </button>
        <button
          onClick={() => setActiveTab('notes')}
          className={`flex-1 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
            activeTab === 'notes'
              ? 'bg-[#27272a] text-white'
              : 'text-[#a1a1aa] hover:text-white'
          }`}
        >
          Быстрые заметки
        </button>
      </div>

      {/* Body */}
      {activeTab === 'tasks' ? (
        <div className="p-3.5 space-y-3">
          {/* Input Row */}
          <div className="flex items-center gap-1.5 bg-[#27272a] p-1.5 rounded-xl border border-[#3f3f46]">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && addTask()}
              placeholder="Новая задача..."
              className="flex-1 bg-transparent text-xs text-white placeholder-[#71717a] px-2 py-1 focus:outline-none"
            />
            <button
              onClick={() => setWithReminder((v) => !v)}
              title="Поставить напоминание +15 мин"
              className={`px-2 py-1 rounded-lg text-[11px] inline-flex items-center gap-1 transition-colors cursor-pointer ${
                withReminder
                  ? 'bg-[#f59e0b]/20 text-[#fbbf24] border border-[#f59e0b]/40'
                  : 'bg-[#323238] text-[#a1a1aa] hover:text-white'
              }`}
            >
              <Clock className="w-3 h-3" />
              {withReminder ? '+15м' : 'Время'}
            </button>
            <button
              onClick={addTask}
              className="p-1.5 rounded-lg bg-[#6366f1] hover:bg-[#4f46e5] text-white transition-colors cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Tasks list */}
          <div className="space-y-1.5 max-h-[210px] overflow-y-auto pr-0.5">
            {tasks.length === 0 ? (
              <div className="text-center py-6 text-xs text-[#71717a]">
                Все задачи на сегодня закрыты
              </div>
            ) : (
              tasks.map((task) => (
                <div
                  key={task.id}
                  onClick={() => toggleTask(task.id)}
                  className="group flex items-start gap-2.5 p-2.5 rounded-xl bg-[#27272a] hover:bg-[#323238] transition-colors cursor-pointer"
                >
                  <div
                    className={`mt-0.5 w-4 h-4 rounded flex items-center justify-center border shrink-0 transition-colors ${
                      task.done
                        ? 'bg-[#10b981] border-[#10b981] text-white'
                        : 'border-[#52525b] bg-[#18181b]'
                    }`}
                  >
                    {task.done && <Check className="w-3 h-3 stroke-[2.5]" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div
                      className={`text-xs leading-relaxed break-words ${
                        task.done ? 'line-through text-[#71717a]' : 'text-[#f4f4f5]'
                      }`}
                    >
                      {task.text}
                    </div>
                    {task.reminder && (
                      <span className="inline-flex items-center gap-1 mt-1 px-1.5 py-0.5 rounded bg-[#f59e0b]/15 text-[#fbbf24] text-[10px]">
                        <Clock className="w-2.5 h-2.5" /> {task.reminder}
                      </span>
                    )}
                  </div>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      removeTask(task.id);
                    }}
                    className="opacity-60 group-hover:opacity-100 p-0.5 text-[#71717a] hover:text-[#ef4444] transition-opacity cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ))
            )}
          </div>

          {/* Footer stats */}
          <div className="pt-1 flex items-center justify-between text-[11px] text-[#a1a1aa]">
            <span>
              Всего: {tasks.length} | Сделано: {doneCount} ({pct}%)
            </span>
            {doneCount > 0 && (
              <button
                onClick={clearDone}
                className="inline-flex items-center gap-1 px-2 py-1 rounded-md bg-[#27272a] hover:bg-[#323238] text-[#a1a1aa] hover:text-white transition-colors cursor-pointer"
              >
                <Trash2 className="w-3 h-3" />
                Очистить
              </button>
            )}
          </div>
        </div>
      ) : (
        <div className="p-3.5">
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={8}
            placeholder="Быстрые заметки, телефоны, мысли..."
            className="w-full rounded-xl bg-[#27272a] border border-[#3f3f46] p-3 text-xs text-[#f4f4f5] placeholder-[#71717a] leading-relaxed focus:outline-none focus:border-[#6366f1] resize-none select-text"
          />
          <div className="mt-1.5 text-[10px] text-[#71717a]">
            Автоматически сохраняется в браузере (в .exe версии — в planner_data.json)
          </div>
        </div>
      )}

      {/* Download Real Windows EXE Bar */}
      <div className="px-3.5 py-2.5 bg-[#202024] border-t border-[#2e2e34] flex items-center justify-between gap-2">
        <span className="text-[11px] text-[#a1a1aa]">Собрано за 5 мин (Python)</span>
        <a
          href="https://github.com/MrRebrik28/mark-vibecode/raw/main/public/downloads/Planner.exe"
          download="Planner.exe"
          className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#f4f4f5] hover:bg-white text-[#18181b] text-[11px] font-semibold transition-colors"
        >
          <Download className="w-3 h-3" />
          Скачать .exe (10 МБ)
        </a>
      </div>
    </div>
  );
};

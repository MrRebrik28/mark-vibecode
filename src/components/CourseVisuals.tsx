import React from 'react';
import { CourseVisualId } from '../data/courseData';
import {
  AlertCircle,
  Check,
  CloudUpload,
  FileCode2,
  FileText,
  FolderOpen,
  GitBranch,
  Globe,
  Terminal,
  X,
} from 'lucide-react';

interface CourseVisualProps {
  visualId: CourseVisualId;
  caption?: string;
}

export const CourseVisual: React.FC<CourseVisualProps> = ({ visualId, caption }) => {
  const renderContent = () => {
    switch (visualId) {
      case 'ai-landscape':
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 sm:p-5 bg-[#F5F5F7]">
            {[
              {
                name: 'Claude (Sonnet / Opus)',
                role: 'Основной станок для кода',
                bestFor: 'Чистые веб-интерфейсы, калькуляторы, трекеры и скрипты одним файлом без лишней воды.',
                badge: 'Выбор №1 для UI',
                accent: 'bg-[#0071E3] text-white',
              },
              {
                name: 'ChatGPT (GPT-4o / o-серия)',
                role: 'Логика, ТЗ и таблицы',
                bestFor: 'Разбор идей, формулы, структура данных и первичное проектирование сценариев.',
                badge: 'Универсал',
                accent: 'bg-[#1D1D1F] text-white',
              },
              {
                name: 'Gemini',
                role: 'Огромный контекст',
                bestFor: 'Когда нужно загрузить длинный PDF, базу заметок или сразу много файлов проекта.',
                badge: 'Большие файлы',
                accent: 'bg-white text-[#1D1D1F] border border-black/10',
              },
              {
                name: 'Antigravity / Cursor / Bolt',
                role: 'Среды вайбкодинга',
                bestFor: 'Многофайловые проекты: агент сам пишет файлы, запускает сборку и деплоит сайт.',
                badge: 'Следующий шаг',
                accent: 'bg-emerald-100 text-emerald-800',
              },
            ].map((item) => (
              <div
                key={item.name}
                className="rounded-2xl bg-white p-4 border border-black/[0.06] space-y-2"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-[#1D1D1F]">{item.name}</span>
                  <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${item.accent}`}>
                    {item.badge}
                  </span>
                </div>
                <div className="text-[11px] font-medium text-[#0071E3]">{item.role}</div>
                <p className="text-xs text-[#6E6E73] leading-relaxed">{item.bestFor}</p>
              </div>
            ))}
          </div>
        );

      case 'prompt-anatomy':
        return (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-4 sm:p-5 bg-[#F5F5F7]">
            <div className="rounded-2xl bg-white p-4 border border-rose-200/80 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-rose-700">
                <X className="w-4 h-4" />
                <span>Сырой запрос («сделай красиво»)</span>
              </div>
              <div className="rounded-xl bg-rose-50/70 p-3 text-xs font-mono text-rose-900">
                «Сделай удобный красивый калькулятор цен на услуги для клиентов»
              </div>
              <div className="rounded-xl p-3 bg-gradient-to-br from-fuchsia-600 via-purple-600 to-indigo-700 text-white space-y-2 opacity-90">
                <div className="text-[11px] font-bold">🚀 SUPER PRICE CALCULATOR PRO</div>
                <div className="h-5 rounded bg-white/20" />
                <div className="h-5 rounded bg-white/20 w-2/3" />
                <div className="text-[10px] text-white/80">
                  Кислотный фон, сломанные отступы, данные исчезают после F5
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white p-4 border border-emerald-200/80 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700">
                <Check className="w-4 h-4" />
                <span>Инженерный промпт (4 опорных блока)</span>
              </div>
              <div className="flex flex-wrap gap-1.5 text-[10px] font-semibold">
                <span className="px-2 py-0.5 rounded-md bg-[#F5F5F7] text-[#1D1D1F]">1. Формат (index.html)</span>
                <span className="px-2 py-0.5 rounded-md bg-[#F5F5F7] text-[#1D1D1F]">2. Блоки экрана</span>
                <span className="px-2 py-0.5 rounded-md bg-[#F5F5F7] text-[#1D1D1F]">3. localStorage</span>
                <span className="px-2 py-0.5 rounded-md bg-[#F5F5F7] text-[#1D1D1F]">4. Светлый стиль</span>
              </div>
              <div className="rounded-xl p-3 bg-[#F5F5F7] border border-black/[0.06] space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold text-[#1D1D1F]">
                  <span>Расчёт проекта</span>
                  <span className="text-[#0071E3]">21 500 ₽</span>
                </div>
                <div className="h-5 rounded-lg bg-white border border-black/[0.05]" />
                <div className="flex justify-end">
                  <span className="px-2.5 py-1 rounded-full bg-[#0071E3] text-white text-[10px] font-medium">
                    Скопировать КП в чат
                  </span>
                </div>
              </div>
            </div>
          </div>
        );

      case 'devtools-debug':
        return (
          <div className="p-4 sm:p-5 bg-[#F5F5F7]">
            <div className="rounded-2xl overflow-hidden border border-black/10 bg-[#1e1e1e] text-[#d4d4d4] shadow-sm">
              <div className="flex items-center justify-between px-3.5 py-2 bg-[#252526] border-b border-[#3c3c3c] text-[11px]">
                <div className="flex items-center gap-2">
                  <Terminal className="w-3.5 h-3.5 text-[#a1a1aa]" />
                  <span className="text-[#a1a1aa]">Chrome DevTools (F12)</span>
                  <span className="px-2 py-0.5 rounded bg-[#1e1e1e] text-white font-medium">Console</span>
                </div>
                <span className="text-rose-400 font-mono">1 error</span>
              </div>
              <div className="p-4 space-y-3 font-mono text-xs">
                <div className="p-3 rounded-xl bg-rose-950/60 border border-rose-500/40 text-rose-200 flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                  <div>
                    <div>Uncaught TypeError: Cannot read properties of null (reading &apos;value&apos;)</div>
                    <div className="text-[10px] text-rose-300/80 mt-1">at addTask (index.html:142:28)</div>
                  </div>
                </div>
                <div className="rounded-xl bg-[#0071E3]/20 border border-[#0071E3]/50 p-3 text-sky-100 font-sans text-xs">
                  <strong className="text-white">Что делать:</strong> выдели красную строку целиком, скопируй и закинь в нейросеть с фразой «исправь только эту ошибку, остальной код не трогай».
                </div>
              </div>
            </div>
          </div>
        );

      case 'planner-real-screen':
        return (
          <div className="p-4 sm:p-6 bg-[#F5F5F7] flex flex-col md:flex-row items-center justify-center gap-6">
            <img
              src="./course/planner-ui.png"
              alt="Реальный скриншот окна Рабочий Планер для Windows"
              className="w-[260px] sm:w-[290px] rounded-xl shadow-[0_16px_40px_rgba(0,0,0,0.18)] border border-black/10"
            />
            <div className="space-y-2.5 max-w-xs text-left">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
                Разбор реального окна
              </div>
              <div className="p-3 rounded-xl bg-white border border-black/[0.06] text-xs text-[#1D1D1F]">
                <strong>Шаг 1 (база):</strong> тёмная тема, поле ввода и список задач с чекбоксами.
              </div>
              <div className="p-3 rounded-xl bg-white border border-black/[0.06] text-xs text-[#1D1D1F]">
                <strong>Шаг 2 (правка):</strong> кнопка «Закреплено» (Ctrl + T) и переключение прозрачности 100% / 88% / 72%.
              </div>
              <div className="p-3 rounded-xl bg-white border border-black/[0.06] text-xs text-[#1D1D1F]">
                <strong>Шаг 3 (правка):</strong> вкладка «Быстрые заметки», будильник и сохранение позиции окна в JSON.
              </div>
            </div>
          </div>
        );

      case 'file-extension-trap':
        return (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-4 sm:p-5 bg-[#F5F5F7]">
            <div className="rounded-2xl bg-white p-4 border border-rose-200/80 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-rose-700">
                <X className="w-4 h-4" />
                <span>Ошибка: файл сохранился как текст</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-rose-50/60 border border-rose-200/60">
                <FileText className="w-8 h-8 text-rose-500 shrink-0" />
                <div>
                  <div className="text-xs font-mono font-bold text-[#1D1D1F]">index.html.txt</div>
                  <div className="text-[11px] text-[#6E6E73]">Откроется снова в Блокноте</div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white p-4 border border-emerald-200/80 space-y-2.5">
              <div className="flex items-center gap-2 text-xs font-semibold text-emerald-700">
                <Check className="w-4 h-4" />
                <span>Правильно: «Тип файла → Все файлы (*.*)»</span>
              </div>
              <div className="flex items-center gap-3 p-3 rounded-xl bg-emerald-50/60 border border-emerald-200/60">
                <FileCode2 className="w-8 h-8 text-[#0071E3] shrink-0" />
                <div>
                  <div className="text-xs font-mono font-bold text-[#1D1D1F]">index.html</div>
                  <div className="text-[11px] text-[#6E6E73]">Иконка браузера • Запускается в 2 клика</div>
                </div>
              </div>
            </div>
          </div>
        );

      case 'site-real-screen':
        return (
          <div className="p-4 sm:p-6 bg-[#F5F5F7] flex flex-col items-center">
            <div className="w-full max-w-md rounded-2xl overflow-hidden border border-black/10 shadow-[0_14px_36px_rgba(0,0,0,0.08)] bg-white">
              <div className="px-3 py-2 bg-[#F5F5F7] border-b border-black/[0.06] flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-black/15" />
                <span className="w-2.5 h-2.5 rounded-full bg-black/15" />
                <span className="w-2.5 h-2.5 rounded-full bg-black/15" />
                <span className="ml-2 text-[10px] font-mono text-[#6E6E73] truncate">
                  mrrebrik28.github.io/mark-vibecode/
                </span>
              </div>
              <img
                src="./course/cupertino-site.png"
                alt="Скриншот сайта в стиле Apple Cupertino"
                className="w-full h-auto block"
              />
            </div>
          </div>
        );

      case 'cloudflare-deploy-ui':
        return (
          <div className="p-4 bg-[#F5F5F7]">
            <div className="rounded-2xl bg-white border border-black/[0.08] p-4 space-y-3">
              <div className="flex items-center justify-between text-xs border-b border-black/[0.06] pb-2.5">
                <span className="font-semibold text-[#1D1D1F]">Cloudflare Pages • Direct Upload</span>
                <span className="text-[11px] font-mono text-[#0071E3]">my-day-focus.pages.dev</span>
              </div>
              <div className="rounded-xl border-2 border-dashed border-[#0071E3]/40 bg-[#0071E3]/[0.03] p-5 text-center space-y-2">
                <CloudUpload className="w-7 h-7 text-[#0071E3] mx-auto" />
                <div className="text-xs font-semibold text-[#1D1D1F]">
                  Перетащи сюда папку <span className="font-mono">my-focus-app/</span>
                </div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white border border-black/[0.06] text-[11px] text-[#6E6E73]">
                  <FolderOpen className="w-3.5 h-3.5 text-[#0071E3]" />
                  <span>my-focus-app / index.html (15 КБ)</span>
                </div>
              </div>
            </div>
          </div>
        );

      case 'github-deploy-ui':
        return (
          <div className="p-4 bg-[#F5F5F7]">
            <div className="rounded-2xl bg-white border border-black/[0.08] p-4 space-y-3">
              <div className="flex items-center justify-between text-xs border-b border-black/[0.06] pb-2.5">
                <span className="font-semibold text-[#1D1D1F]">GitHub • Settings → Pages</span>
                <span className="inline-flex items-center gap-1 text-[11px] text-emerald-700 font-medium">
                  <Globe className="w-3 h-3" /> Your site is live
                </span>
              </div>
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#F5F5F7] border border-black/10 font-mono text-[#1D1D1F]">
                  <GitBranch className="w-3.5 h-3.5 text-[#6E6E73]" /> main
                </span>
                <span className="px-3 py-1.5 rounded-lg bg-[#F5F5F7] border border-black/10 font-mono text-[#1D1D1F]">
                  / (root)
                </span>
                <span className="px-3.5 py-1.5 rounded-lg bg-emerald-600 text-white font-semibold">
                  Save
                </span>
              </div>
              <div className="text-[11px] text-[#6E6E73]">
                Через 1–2 минуты сверху появится зелёная плашка с твоей постоянной ссылкой <span className="font-mono text-[#1D1D1F]">https://логин.github.io/focus-app/</span>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <figure className="rounded-2xl overflow-hidden border border-black/[0.08] bg-white my-4 break-inside-avoid">
      {renderContent()}
      {caption && (
        <figcaption className="px-4 py-2.5 bg-white border-t border-black/[0.06] text-[11px] text-[#6E6E73]">
          {caption}
        </figcaption>
      )}
    </figure>
  );
};

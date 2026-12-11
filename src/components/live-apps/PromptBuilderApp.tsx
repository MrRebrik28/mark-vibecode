import React, { useState } from 'react';
import { Check, Copy } from 'lucide-react';

const FORMATS = [
  { id: 'single-html', label: 'Веб-апп (1 файл index.html)' },
  { id: 'pwa', label: 'PWA на экран смартфона' },
  { id: 'tg-mini', label: 'Telegram Mini App' },
  { id: 'win-exe', label: 'Настольная утилита Python (.exe)' },
];

const STORAGES = [
  { id: 'local', label: 'localStorage в браузере' },
  { id: 'json', label: 'Локальный JSON-файл' },
  { id: 'sheets', label: 'Связка с Google Таблицами' },
];

export const PromptBuilderApp: React.FC = () => {
  const [format, setFormat] = useState(FORMATS[0].label);
  const [storage, setStorage] = useState(STORAGES[0].label);
  const [goal, setGoal] = useState('учёт ежедневных расходов по 4 категориям с лимитом на месяц');
  const [copied, setCopied] = useState(false);

  const builtPrompt = `Собери рабочий продукт в формате: ${format}.
Задача простыми словами: ${goal || 'опиши свою задачу'}.

Требования к интерфейсу и логике:
— хранение всех данных: ${storage}, чтобы после перезагрузки ничего не терялось
— светлый спокойный интерфейс в стиле Apple (#F5F5F7 фон, #FFFFFF карточки, акцент #0071E3, без кислотных градиентов)
— адаптация под экран смартфона (высота кнопок от 44px, без горизонтального скролла)
— отдай полный готовый код целиком без сокращений и заглушек.`;

  const copyPrompt = () => {
    navigator.clipboard.writeText(builtPrompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="space-y-3 text-left">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div>
          <label className="block text-[11px] font-medium text-[#6E6E73] mb-1">
            Что собираем
          </label>
          <select
            value={format}
            onChange={(e) => setFormat(e.target.value)}
            className="w-full rounded-xl bg-[#F5F5F7] px-3 py-2 text-xs font-medium text-[#1D1D1F] border border-black/[0.06] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/30"
          >
            {FORMATS.map((f) => (
              <option key={f.id} value={f.label}>
                {f.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-medium text-[#6E6E73] mb-1">
            Где живут данные
          </label>
          <select
            value={storage}
            onChange={(e) => setStorage(e.target.value)}
            className="w-full rounded-xl bg-[#F5F5F7] px-3 py-2 text-xs font-medium text-[#1D1D1F] border border-black/[0.06] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/30"
          >
            {STORAGES.map((s) => (
              <option key={s.id} value={s.label}>
                {s.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label className="block text-[11px] font-medium text-[#6E6E73] mb-1">
          Суть задачи своими словами
        </label>
        <input
          type="text"
          value={goal}
          onChange={(e) => setGoal(e.target.value)}
          placeholder="Например: калькулятор доставки для менеджера..."
          className="w-full rounded-xl bg-[#F5F5F7] px-3 py-2 text-xs text-[#1D1D1F] border border-black/[0.06] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/30"
        />
      </div>

      <div className="rounded-xl bg-[#F5F5F7] p-3 border border-black/[0.05]">
        <pre className="text-[11px] font-mono text-[#1D1D1F] whitespace-pre-wrap leading-relaxed max-h-[135px] overflow-y-auto">
          {builtPrompt}
        </pre>
        <div className="mt-2.5 flex justify-end">
          <button
            type="button"
            onClick={copyPrompt}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-xs font-medium transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Промпт скопирован' : 'Скопировать готовый промпт'}
          </button>
        </div>
      </div>
    </div>
  );
};

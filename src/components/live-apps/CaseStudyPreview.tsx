import React, { useState } from 'react';
import { CasePreviewId } from '../../data/appsData';
import { Calendar, Check, ArrowRight, Play, Pause, RotateCcw, Smartphone, Table2 } from 'lucide-react';

interface CaseStudyPreviewProps {
  previewId: CasePreviewId;
}

export const CaseStudyPreview: React.FC<CaseStudyPreviewProps> = ({ previewId }) => {
  const [selectedSlot, setSelectedSlot] = useState('14:30');
  const [booked, setBooked] = useState(false);
  const [habits, setHabits] = useState([
    { id: 1, name: '30 минут без телефона утром', streak: 12, done: true },
    { id: 2, name: 'Спринт по главному проекту', streak: 9, done: true },
    { id: 3, name: 'Прогулка 8 000 шагов', streak: 5, done: false },
  ]);
  const [timerRunning, setTimerRunning] = useState(false);

  if (previewId === 'tg-booking') {
    const slots = ['11:00', '13:00', '14:30', '17:00', '18:30'];
    return (
      <div className="rounded-2xl bg-[#F5F5F7] p-3.5 border border-black/[0.05] text-left space-y-2.5">
        <div className="flex items-center justify-between text-[11px] text-[#6E6E73]">
          <span className="font-medium text-[#1D1D1F]">Telegram Mini App • Запись</span>
          <span className="inline-flex items-center gap-1 text-[#0071E3]">
            <Calendar className="w-3 h-3" /> Чт, 14 дек
          </span>
        </div>
        <div className="p-2.5 rounded-xl bg-white border border-black/[0.05] flex items-center justify-between">
          <div>
            <div className="text-xs font-semibold text-[#1D1D1F]">Консультация + разбор (45 мин)</div>
            <div className="text-[11px] text-[#6E6E73]">Свободные окна на завтра</div>
          </div>
          <span className="text-xs font-bold text-[#1D1D1F]">3 500 ₽</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {slots.map((slot) => (
            <button
              key={slot}
              type="button"
              onClick={() => {
                setSelectedSlot(slot);
                setBooked(false);
              }}
              className={`px-2.5 py-1 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                selectedSlot === slot
                  ? 'bg-[#0071E3] text-white'
                  : 'bg-white text-[#1D1D1F] border border-black/[0.06] hover:bg-black/5'
              }`}
            >
              {slot}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => setBooked(true)}
          className={`w-full py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer ${
            booked
              ? 'bg-emerald-600 text-white'
              : 'bg-[#1D1D1F] hover:bg-black text-white'
          }`}
        >
          {booked ? `Запись на ${selectedSlot} отправлена в бота` : `Подтвердить запись на ${selectedSlot}`}
        </button>
      </div>
    );
  }

  if (previewId === 'lead-parser') {
    return (
      <div className="rounded-2xl bg-[#F5F5F7] p-3.5 border border-black/[0.05] text-left space-y-2.5">
        <div className="p-2.5 rounded-xl bg-white border border-black/[0.05] text-[11px] text-[#6E6E73] leading-relaxed">
          <span className="font-semibold text-[#1D1D1F]">Входящее в чат:</span> «Привет! Меня зовут Илья, у нас мебельный цех. Нужен калькулятор шкафов в ТГ до пятницы, бюджет около 25к...»
        </div>
        <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#0071E3]">
          <Table2 className="w-3.5 h-3.5" /> Автозапись в Google Таблицу за 2 сек
          <ArrowRight className="w-3 h-3" />
        </div>
        <div className="grid grid-cols-4 gap-1.5 text-[11px]">
          <div className="p-2 rounded-lg bg-white border border-black/[0.05]">
            <div className="text-[#6E6E73] text-[10px]">Клиент</div>
            <div className="font-semibold text-[#1D1D1F]">Илья (Мебель)</div>
          </div>
          <div className="p-2 rounded-lg bg-white border border-black/[0.05]">
            <div className="text-[#6E6E73] text-[10px]">Задача</div>
            <div className="font-semibold text-[#1D1D1F]">Калькулятор ТГ</div>
          </div>
          <div className="p-2 rounded-lg bg-white border border-black/[0.05]">
            <div className="text-[#6E6E73] text-[10px]">Бюджет</div>
            <div className="font-semibold text-emerald-700">~25 000 ₽</div>
          </div>
          <div className="p-2 rounded-lg bg-white border border-black/[0.05]">
            <div className="text-[#6E6E73] text-[10px]">Срок</div>
            <div className="font-semibold text-amber-700">До пятницы</div>
          </div>
        </div>
      </div>
    );
  }

  if (previewId === 'team-billing') {
    const rows = [
      { project: 'Лендинг + бот логистики', sum: '45 000 ₽', state: 'Оплачен', color: 'bg-emerald-100 text-emerald-800' },
      { project: 'Калькулятор кровли', sum: '18 000 ₽', state: 'Ждём финал 50%', color: 'bg-amber-100 text-amber-800' },
      { project: 'Мини-апп кофейни', sum: '32 000 ₽', state: 'Аванс получен', color: 'bg-sky-100 text-sky-800' },
    ];
    return (
      <div className="rounded-2xl bg-[#F5F5F7] p-3.5 border border-black/[0.05] text-left space-y-2">
        <div className="flex items-center justify-between text-xs pb-1">
          <span className="text-[#6E6E73]">Декабрь • В кассе: <strong className="text-[#1D1D1F]">77 000 ₽</strong></span>
          <span className="text-amber-700 font-medium">Ждём: 18 000 ₽</span>
        </div>
        {rows.map((r) => (
          <div
            key={r.project}
            className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-white border border-black/[0.04]"
          >
            <div className="min-w-0">
              <div className="text-xs font-medium text-[#1D1D1F] truncate">{r.project}</div>
              <div className="text-[11px] text-[#6E6E73]">{r.sum}</div>
            </div>
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold shrink-0 ${r.color}`}>
              {r.state}
            </span>
          </div>
        ))}
      </div>
    );
  }

  if (previewId === 'pwa-habits') {
    return (
      <div className="rounded-2xl bg-[#F5F5F7] p-3.5 border border-black/[0.05] text-left space-y-2">
        <div className="flex items-center justify-between text-[11px] text-[#6E6E73]">
          <span className="inline-flex items-center gap-1 font-medium text-[#1D1D1F]">
            <Smartphone className="w-3.5 h-3.5 text-[#0071E3]" /> Иконка на экране iOS / Android
          </span>
          <span>Оффлайн PWA</span>
        </div>
        {habits.map((h) => (
          <button
            key={h.id}
            type="button"
            onClick={() =>
              setHabits((prev) =>
                prev.map((item) =>
                  item.id === h.id ? { ...item, done: !item.done } : item
                )
              )
            }
            className="w-full flex items-center justify-between p-2.5 rounded-xl bg-white border border-black/[0.04] hover:border-black/10 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <div
                className={`w-4 h-4 rounded-full flex items-center justify-center ${
                  h.done ? 'bg-[#0071E3] text-white' : 'border border-black/20'
                }`}
              >
                {h.done && <Check className="w-2.5 h-2.5 stroke-[3]" />}
              </div>
              <span className={`text-xs font-medium ${h.done ? 'text-[#1D1D1F]' : 'text-[#6E6E73]'}`}>
                {h.name}
              </span>
            </div>
            <span className="text-[11px] font-semibold text-[#6E6E73]">{h.streak} дн.</span>
          </button>
        ))}
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-[#F5F5F7] p-3.5 border border-black/[0.05] text-left space-y-3">
      <div className="flex items-center justify-between">
        <div>
          <div className="text-[11px] text-[#6E6E73]">Текущий спринт (25 мин)</div>
          <div className="text-xs font-semibold text-[#1D1D1F]">Сверстать экран бесплатного курса</div>
        </div>
        <div className="text-xl font-mono font-bold text-[#1D1D1F]">
          {timerRunning ? '24:58' : '25:00'}
        </div>
      </div>
      <div className="flex items-center justify-between gap-2 pt-1 border-t border-black/[0.06]">
        <span className="text-[11px] text-[#6E6E73]">За сегодня: 3 спринта (1 ч 40 мин чистого фокуса)</span>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setTimerRunning((v) => !v)}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#1D1D1F] text-white text-[11px] font-medium cursor-pointer"
          >
            {timerRunning ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
            {timerRunning ? 'Пауза' : 'Старт'}
          </button>
          <button
            type="button"
            onClick={() => setTimerRunning(false)}
            className="p-1 rounded-lg bg-white border border-black/10 text-[#6E6E73] cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
          </button>
        </div>
      </div>
    </div>
  );
};

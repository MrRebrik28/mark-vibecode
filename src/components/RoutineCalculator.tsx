import React, { useState } from 'react';
import { ArrowRight, Check } from 'lucide-react';
import { PainTag } from '../data/appsData';

interface RoutineTaskOption {
  id: string;
  label: string;
  minutesPerDay: number;
  painTag: PainTag;
  solutionHint: string;
}

const ROUTINE_OPTIONS: RoutineTaskOption[] = [
  {
    id: 'quotes',
    label: 'Считаю клиентам КП, сметы и маржу вручную',
    minutesPerDay: 35,
    painTag: 'slow-quotes',
    solutionHint: 'Калькулятор КП + Юнит-экономика',
  },
  {
    id: 'leads',
    label: 'Переписываюсь по свободным слотам и переношу заявки в таблицы',
    minutesPerDay: 45,
    painTag: 'tg-clients',
    solutionHint: 'TG Mini App записи + ИИ-разборщик заявок',
  },
  {
    id: 'windows',
    label: 'Теряю задачи и заметки среди десятка открытых окон',
    minutesPerDay: 25,
    painTag: 'lose-tasks',
    solutionHint: 'Рабочий Планер поверх окон + Таймер спринтов',
  },
  {
    id: 'prompts',
    label: 'Долго объясняю нейросети задачу и переделываю кривой результат',
    minutesPerDay: 30,
    painTag: 'better-prompts',
    solutionHint: 'Конструктор инженерных промптов',
  },
];

interface RoutineCalculatorProps {
  onSelectFilter: (tag: PainTag) => void;
}

export const RoutineCalculator: React.FC<RoutineCalculatorProps> = ({ onSelectFilter }) => {
  const [selectedIds, setSelectedIds] = useState<string[]>(['quotes', 'windows']);
  const [workDaysPerMonth, setWorkDaysPerMonth] = useState<number>(22);

  const toggleOption = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((i) => i !== id)
          : prev
        : [...prev, id]
    );
  };

  const activeOptions = ROUTINE_OPTIONS.filter((o) => selectedIds.includes(o.id));
  const dailyMinutes = activeOptions.reduce((sum, o) => sum + o.minutesPerDay, 0);
  const monthlyHours = Math.round((dailyMinutes * workDaysPerMonth) / 60);
  const savedHours = Math.round(monthlyHours * 0.78);
  const savedWorkDaysPerYear = Math.round((savedHours * 12) / 8);

  const primaryTag: PainTag = activeOptions[0]?.painTag || 'all';

  return (
    <section id="routine-calc" className="py-12 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto apple-card rounded-[32px] p-6 sm:p-10">
        <div className="max-w-2xl mb-8">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#0071E3] mb-2">
            Интерактивный расчёт
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1D1D1F]">
            Сколько часов в месяц съедает мелкая рутина
          </h2>
          <p className="text-sm sm:text-base text-[#6E6E73] mt-2">
            Отметь задачи, которые приходится делать руками каждую неделю — посчитаем, сколько времени освобождают простые мини-аппы под себя.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-3">
            {ROUTINE_OPTIONS.map((opt) => {
              const active = selectedIds.includes(opt.id);
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => toggleOption(opt.id)}
                  className={`w-full flex items-center justify-between gap-4 p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                    active
                      ? 'bg-[#0071E3]/[0.05] border-[#0071E3]/40'
                      : 'bg-[#F5F5F7]/70 border-black/[0.05] hover:bg-[#F5F5F7]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={`mt-0.5 w-5 h-5 rounded-md flex items-center justify-center shrink-0 transition-colors ${
                        active ? 'bg-[#0071E3] text-white' : 'bg-white border border-black/20'
                      }`}
                    >
                      {active && <Check className="w-3.5 h-3.5 stroke-[2.5]" />}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-[#1D1D1F]">{opt.label}</div>
                      <div className="text-xs text-[#6E6E73] mt-0.5">
                        Закрывает: {opt.solutionHint}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-[#6E6E73] shrink-0">
                    ~{opt.minutesPerDay} мин/день
                  </span>
                </button>
              );
            })}

            <div className="pt-3 px-1">
              <div className="flex items-center justify-between text-xs mb-2">
                <span className="text-[#6E6E73]">Рабочих дней с этими задачами в месяц</span>
                <span className="font-semibold text-[#1D1D1F]">{workDaysPerMonth} дн.</span>
              </div>
              <input
                type="range"
                min={10}
                max={30}
                step={1}
                value={workDaysPerMonth}
                onChange={(e) => setWorkDaysPerMonth(Number(e.target.value))}
                className="w-full apple-slider"
              />
            </div>
          </div>

          <div className="lg:col-span-5 rounded-[24px] bg-[#F5F5F7] p-6 sm:p-7 border border-black/[0.05] space-y-5">
            <div>
              <div className="text-xs font-medium text-[#6E6E73]">Можно освободить автоматизацией</div>
              <div className="text-4xl sm:text-5xl font-bold tracking-[-0.03em] text-[#1D1D1F] mt-1">
                ~{savedHours} ч <span className="text-lg font-medium text-[#6E6E73]">/ мес</span>
              </div>
              <div className="text-xs text-[#6E6E73] mt-2">
                Это примерно <strong className="text-[#1D1D1F]">{savedWorkDaysPerYear} полноценных рабочих дней</strong> за год, которые уходят на однообразные клики и переписки.
              </div>
            </div>

            <div className="space-y-1.5 pt-3 border-t border-black/[0.06]">
              <div className="text-xs font-medium text-[#6E6E73]">Подходящие решения в витрине:</div>
              <div className="flex flex-wrap gap-1.5">
                {activeOptions.map((o) => (
                  <span
                    key={o.id}
                    className="px-2.5 py-1 rounded-lg bg-white text-xs font-medium text-[#1D1D1F] border border-black/[0.06]"
                  >
                    {o.solutionHint}
                  </span>
                ))}
              </div>
            </div>

            <a
              href="#projects"
              onClick={() => onSelectFilter(primaryTag)}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#1D1D1F] hover:bg-black text-white text-xs sm:text-sm font-medium transition-colors"
            >
              <span>Показать эти инструменты в сетке</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

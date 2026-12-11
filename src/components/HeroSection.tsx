import React, { useState } from 'react';
import { ArrowDownRight, AppWindow, Check, Copy, Download, Sparkles } from 'lucide-react';
import { MINI_APPS } from '../data/appsData';

interface HeroSectionProps {
  onOpenPlanner: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenPlanner }) => {
  const [heroView, setHeroView] = useState<'product' | 'prompt'>('product');
  const [copied, setCopied] = useState(false);

  const plannerApp = MINI_APPS[0];

  const handleCopy = () => {
    navigator.clipboard.writeText(plannerApp.prompt);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="pt-12 pb-16 sm:pt-20 sm:pb-24 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left column: clear human positioning */}
        <div className="lg:col-span-7 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-black/[0.06] shadow-2xs text-xs text-[#6E6E73]">
            <span className="w-2 h-2 rounded-full bg-[#0071E3]" />
            <span>Практика вайбкодинга • Без классического программирования</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] leading-[1.08] text-[#1D1D1F]">
            Перевожу задачи с обычного языка на язык нейросетей.
          </h1>

          <p className="text-base sm:text-lg text-[#6E6E73] leading-relaxed max-w-2xl">
            Привет, я Марк. Собираю лёгкие рабочие веб-сервисы, калькуляторы, Telegram Mini Apps и личные трекеры за один вечер. Ниже можно потыкать 10 готовых инструментов, переключить любой из них в исходный промпт и забрать бесплатный курс для старта.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <a
              href="#free-course"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-sm font-medium shadow-xs transition-all"
            >
              <span>Забрать бесплатный курс</span>
              <ArrowDownRight className="w-4 h-4" />
            </a>

            <a
              href="#projects"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-white hover:bg-black/[0.03] text-[#1D1D1F] text-sm font-medium border border-black/10 transition-colors"
            >
              <span>Смотреть 10 мини-аппов</span>
            </a>
          </div>

          <div className="pt-3 grid grid-cols-3 gap-4 max-w-lg border-t border-black/[0.06]">
            <div>
              <div className="text-xl sm:text-2xl font-bold tracking-tight text-[#1D1D1F]">5–30 мин</div>
              <div className="text-xs text-[#6E6E73]">на сборку одного мини-инструмента</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold tracking-tight text-[#1D1D1F]">0 ₽</div>
              <div className="text-xs text-[#6E6E73]">публикация на Cloudflare и GitHub</div>
            </div>
            <div>
              <div className="text-xl sm:text-2xl font-bold tracking-tight text-[#1D1D1F]">Без ВКС</div>
              <div className="text-xs text-[#6E6E73]">только живые экраны, схемы и чаты</div>
            </div>
          </div>
        </div>

        {/* Right column: Interactive Cupertino Prompt <-> Product showcase */}
        <div className="lg:col-span-5">
          <div className="apple-card rounded-[28px] p-5 sm:p-6">
            {/* iOS Segmented Toggle */}
            <div className="flex items-center justify-between gap-3 mb-5">
              <div className="text-xs font-medium text-[#6E6E73]">
                Пример: <span className="text-[#1D1D1F] font-semibold">Планер за 5 минут</span>
              </div>
              <div className="inline-flex p-1 rounded-full bg-[#F5F5F7] border border-black/[0.05]">
                <button
                  type="button"
                  onClick={() => setHeroView('product')}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    heroView === 'product'
                      ? 'bg-white text-[#1D1D1F] shadow-xs'
                      : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                  }`}
                >
                  Продукт
                </button>
                <button
                  type="button"
                  onClick={() => setHeroView('prompt')}
                  className={`px-3 py-1 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    heroView === 'prompt'
                      ? 'bg-white text-[#1D1D1F] shadow-xs'
                      : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                  }`}
                >
                  Промпт
                </button>
              </div>
            </div>

            {heroView === 'product' ? (
              <div className="space-y-4">
                <div className="rounded-2xl bg-[#18181b] text-[#f4f4f5] p-4 border border-[#3f3f46] shadow-md">
                  <div className="flex items-center justify-between pb-3 border-b border-[#27272a]">
                    <span className="text-xs font-semibold">Рабочий Планер • Windows</span>
                    <div className="flex items-center gap-1.5">
                      <span className="px-2 py-0.5 rounded bg-[#0284c7] text-[10px] font-medium">
                        Закреплено
                      </span>
                      <span className="px-2 py-0.5 rounded bg-[#27272a] text-[10px] text-[#a1a1aa]">
                        88%
                      </span>
                    </div>
                  </div>
                  <div className="py-3 space-y-2 text-xs">
                    <div className="flex items-center gap-2.5 p-2 rounded-lg bg-[#27272a]">
                      <span className="w-3.5 h-3.5 rounded bg-[#10b981] flex items-center justify-center text-white">
                        <Check className="w-2.5 h-2.5 stroke-[3]" />
                      </span>
                      <span className="line-through text-[#71717a]">Собрать прототип одним запросом</span>
                    </div>
                    <div className="flex items-center gap-2.5 p-2 rounded-lg bg-[#27272a]">
                      <span className="w-3.5 h-3.5 rounded border border-[#52525b]" />
                      <span>Упаковать в автономный Planner.exe</span>
                    </div>
                    <div className="flex items-center justify-between p-2 rounded-lg bg-[#27272a]">
                      <div className="flex items-center gap-2.5">
                        <span className="w-3.5 h-3.5 rounded border border-[#52525b]" />
                        <span>Выложить разбор в канал</span>
                      </div>
                      <span className="px-1.5 py-0.5 rounded bg-[#f59e0b]/20 text-[#fbbf24] text-[10px]">
                        16:30
                      </span>
                    </div>
                  </div>
                  <div className="pt-2 border-t border-[#27272a] flex items-center justify-between text-[11px] text-[#a1a1aa]">
                    <span>904 строки Python • Поверх всех окон</span>
                    <span>Ctrl + T</span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={onOpenPlanner}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-xl bg-[#1D1D1F] hover:bg-black text-white text-xs font-medium transition-colors cursor-pointer"
                  >
                    <AppWindow className="w-3.5 h-3.5" />
                    Открыть живое окно на сайте
                  </button>
                  <a
                    href="https://github.com/MrRebrik28/mark-vibecode/raw/main/public/downloads/Planner.exe"
                    download="Planner.exe"
                    className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-[#F5F5F7] hover:bg-black/[0.07] text-[#1D1D1F] text-xs font-medium transition-colors"
                  >
                    <Download className="w-3.5 h-3.5" />
                    .exe
                  </a>
                </div>
              </div>
            ) : (
              <div className="space-y-3">
                <div className="flex items-center gap-1.5 text-xs text-[#0071E3] font-medium">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Запрос, с которого собрана эта утилита:</span>
                </div>
                <pre className="rounded-2xl bg-[#F5F5F7] p-3.5 text-[11px] font-mono text-[#1D1D1F] whitespace-pre-wrap leading-relaxed border border-black/[0.05] max-h-[220px] overflow-y-auto">
                  {plannerApp.prompt}
                </pre>
                <div className="flex items-center justify-between pt-1">
                  <span className="text-[11px] text-[#6E6E73]">Время сборки: 5 минут</span>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-xs font-medium transition-colors cursor-pointer"
                  >
                    {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                    {copied ? 'Скопировано' : 'Скопировать промпт'}
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

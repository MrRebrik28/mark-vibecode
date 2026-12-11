import React, { useState } from 'react';
import {
  MINI_APPS,
  MiniAppProject,
  PAIN_FILTERS,
  PainTag,
} from '../data/appsData';
import { QuoteCalculatorApp } from './live-apps/QuoteCalculatorApp';
import { UnitEconomicsApp } from './live-apps/UnitEconomicsApp';
import { SubscriptionsTrackerApp } from './live-apps/SubscriptionsTrackerApp';
import { PromptBuilderApp } from './live-apps/PromptBuilderApp';
import { CaseStudyPreview } from './live-apps/CaseStudyPreview';
import {
  AppWindow,
  Check,
  Clock,
  Copy,
  Download,
  Search,
  X,
} from 'lucide-react';

interface AppsShowcaseProps {
  activeTag: PainTag;
  onChangeTag: (tag: PainTag) => void;
  onOpenPlanner: () => void;
}

export const AppsShowcase: React.FC<AppsShowcaseProps> = ({
  activeTag,
  onChangeTag,
  onOpenPlanner,
}) => {
  const [query, setQuery] = useState('');
  const [globalMode, setGlobalMode] = useState<'product' | 'prompt'>('product');
  const [cardModes, setCardModes] = useState<Record<string, 'product' | 'prompt'>>({});
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleGlobalMode = (mode: 'product' | 'prompt') => {
    setGlobalMode(mode);
    setCardModes({});
  };

  const getCardMode = (id: string) => cardModes[id] ?? globalMode;

  const setSingleCardMode = (id: string, mode: 'product' | 'prompt') => {
    setCardModes((prev) => ({ ...prev, [id]: mode }));
  };

  const copyPrompt = (project: MiniAppProject) => {
    navigator.clipboard.writeText(project.prompt);
    setCopiedId(project.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredApps = MINI_APPS.filter((app) => {
    const matchesTag = activeTag === 'all' || app.painTags.includes(activeTag);
    const q = query.trim().toLowerCase();
    if (!q) return matchesTag;
    const stem = q.length >= 5 ? q.slice(0, -1) : q;
    const hay = `${app.title} ${app.subtitle} ${app.categoryLabel} ${app.problemNote} ${app.resultNote} ${app.prompt}`.toLowerCase();
    return matchesTag && (hay.includes(q) || hay.includes(stem));
  });

  const renderLiveOrPreview = (app: MiniAppProject) => {
    if (app.liveAppId === 'planner') {
      return (
        <div className="rounded-2xl bg-[#18181b] text-[#f4f4f5] p-4 border border-[#3f3f46] space-y-3 text-left">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold">Рабочий Планер • Windows (.exe)</span>
            <span className="px-2 py-0.5 rounded bg-[#0284c7] text-[10px] font-medium">
              Always on Top
            </span>
          </div>
          <p className="text-xs text-[#a1a1aa] leading-relaxed">
            Висит поверх браузера, таблиц и рабочих программ. Меняет прозрачность (100% / 88% / 72%), ставит будильники к задачам и держит быстрые заметки.
          </p>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={onOpenPlanner}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-[#f4f4f5] text-[#18181b] text-xs font-semibold transition-colors cursor-pointer"
            >
              <AppWindow className="w-3.5 h-3.5" />
              Открыть живое плавающее окно
            </button>
            <a
              href="https://github.com/MrRebrik28/mark-vibecode/raw/main/public/downloads/Planner.exe"
              download="Planner.exe"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#27272a] hover:bg-[#323238] text-[#f4f4f5] text-xs font-medium border border-[#3f3f46] transition-colors"
            >
              <Download className="w-3.5 h-3.5" />
              Скачать Planner.exe
            </a>
          </div>
        </div>
      );
    }
    if (app.liveAppId === 'quote-calc') return <QuoteCalculatorApp />;
    if (app.liveAppId === 'unit-econ') return <UnitEconomicsApp />;
    if (app.liveAppId === 'subs-tracker') return <SubscriptionsTrackerApp />;
    if (app.liveAppId === 'prompt-builder') return <PromptBuilderApp />;
    if (app.casePreviewId) return <CaseStudyPreview previewId={app.casePreviewId} />;
    return null;
  };

  return (
    <section id="projects" className="py-14 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-8">
        {/* Header & Global Switch */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
              Витрина работ • 10 инструментов
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#1D1D1F]">
              От бытовых трекеров до рабочих бизнес-утилит
            </h2>
            <p className="text-sm sm:text-base text-[#6E6E73]">
              5 мини-аппов работают прямо внутри карточек — можно считать цифры и копировать результат. Ещё 5 оформлены как интерактивные кейсы. У каждого проекта есть переключатель в исходный промпт.
            </p>
          </div>

          <div className="shrink-0 self-start md:self-auto inline-flex items-center gap-2 p-1.5 rounded-full bg-white border border-black/[0.06] shadow-2xs">
            <button
              type="button"
              onClick={() => handleGlobalMode('product')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                globalMode === 'product'
                  ? 'bg-[#1D1D1F] text-white'
                  : 'text-[#6E6E73] hover:text-[#1D1D1F]'
              }`}
            >
              Все экраны
            </button>
            <button
              type="button"
              onClick={() => handleGlobalMode('prompt')}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                globalMode === 'prompt'
                  ? 'bg-[#1D1D1F] text-white'
                  : 'text-[#6E6E73] hover:text-[#1D1D1F]'
              }`}
            >
              Все промпты
            </button>
          </div>
        </div>

        {/* Spotlight Filter Bar */}
        <div className="apple-card rounded-2xl p-3 sm:p-4 space-y-3">
          <div className="relative">
            <Search className="w-4 h-4 text-[#6E6E73] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Spotlight-поиск по задачам: смета, маржа, Telegram, подписки, планер..."
              className="w-full rounded-xl bg-[#F5F5F7] pl-10 pr-9 py-2.5 text-xs sm:text-sm text-[#1D1D1F] placeholder-[#6E6E73] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/30"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-[#6E6E73] hover:text-[#1D1D1F] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            {PAIN_FILTERS.map((f) => {
              const active = activeTag === f.id;
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => onChangeTag(f.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    active
                      ? 'bg-[#0071E3] text-white shadow-2xs'
                      : 'bg-[#F5F5F7] text-[#6E6E73] hover:text-[#1D1D1F] hover:bg-black/[0.06]'
                  }`}
                >
                  {f.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Bento Grid */}
        {filteredApps.length === 0 ? (
          <div className="apple-card rounded-3xl p-10 text-center space-y-3">
            <div className="text-base font-semibold text-[#1D1D1F]">
              По такому запросу карточек не нашлось
            </div>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                onChangeTag('all');
              }}
              className="px-4 py-2 rounded-full bg-[#1D1D1F] text-white text-xs font-medium cursor-pointer"
            >
              Показать все 10 проектов
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {filteredApps.map((app) => {
              const mode = getCardMode(app.id);
              const isWide = app.liveAppId === 'quote-calc';

              return (
                <article
                  key={app.id}
                  className={`apple-card rounded-[28px] p-5 sm:p-6 flex flex-col justify-between gap-5 ${
                    isWide ? 'lg:col-span-12' : 'lg:col-span-6'
                  }`}
                >
                  {/* Card Top */}
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span
                          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-medium ${
                            app.isLive
                              ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/70'
                              : 'bg-[#F5F5F7] text-[#6E6E73]'
                          }`}
                        >
                          {app.isLive && <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />}
                          {app.isLive ? 'Живой апп на сайте' : 'Интерактивный кейс'}
                        </span>
                        <span className="text-[11px] text-[#6E6E73]">{app.categoryLabel}</span>
                      </div>

                      {/* Per-Card iOS Switch */}
                      <div className="inline-flex p-0.5 rounded-full bg-[#F5F5F7] border border-black/[0.05]">
                        <button
                          type="button"
                          onClick={() => setSingleCardMode(app.id, 'product')}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-all cursor-pointer ${
                            mode === 'product'
                              ? 'bg-white text-[#1D1D1F] shadow-2xs'
                              : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                          }`}
                        >
                          Экран
                        </button>
                        <button
                          type="button"
                          onClick={() => setSingleCardMode(app.id, 'prompt')}
                          className={`px-2.5 py-1 rounded-full text-[11px] font-medium transition-all cursor-pointer ${
                            mode === 'prompt'
                              ? 'bg-white text-[#1D1D1F] shadow-2xs'
                              : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                          }`}
                        >
                          Промпт
                        </button>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg sm:text-xl font-bold tracking-tight text-[#1D1D1F]">
                        {app.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#6E6E73] mt-1 leading-relaxed">
                        {mode === 'product' ? app.problemNote : app.resultNote}
                      </p>
                    </div>
                  </div>

                  {/* Card Interactive Body */}
                  <div>
                    {mode === 'product' ? (
                      renderLiveOrPreview(app)
                    ) : (
                      <div className="rounded-2xl bg-[#F5F5F7] p-4 border border-black/[0.05] space-y-3 text-left">
                        <div className="flex items-center justify-between text-[11px] text-[#6E6E73]">
                          <span className="font-medium text-[#1D1D1F]">Исходный запрос к нейросети</span>
                          <span>Сборка: {app.buildTime}</span>
                        </div>
                        <pre className="text-xs font-mono text-[#1D1D1F] whitespace-pre-wrap leading-relaxed bg-white p-3.5 rounded-xl border border-black/[0.05] max-h-[210px] overflow-y-auto">
                          {app.prompt}
                        </pre>
                        <div className="flex justify-end">
                          <button
                            type="button"
                            onClick={() => copyPrompt(app)}
                            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-xs font-medium transition-colors cursor-pointer"
                          >
                            {copiedId === app.id ? (
                              <Check className="w-3.5 h-3.5" />
                            ) : (
                              <Copy className="w-3.5 h-3.5" />
                            )}
                            {copiedId === app.id ? 'Скопировано' : 'Скопировать промпт'}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Card Footer */}
                  <div className="pt-3 border-t border-black/[0.05] flex flex-wrap items-center justify-between gap-2 text-xs text-[#6E6E73]">
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="w-3.5 h-3.5 text-[#0071E3]" />
                      Собрано за <strong className="text-[#1D1D1F] font-medium">{app.buildTime}</strong>
                    </span>
                    <span>
                      Экономит <strong className="text-[#1D1D1F] font-medium">~{app.savedHoursPerMonth} ч/мес</strong>
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};

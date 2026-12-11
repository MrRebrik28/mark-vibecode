import React, { useEffect, useState } from 'react';
import {
  COURSE_ACCESS_CODE,
  COURSE_LESSONS,
  TELEGRAM_CHANNEL_URL,
} from '../data/courseData';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  KeyRound,
  Lock,
  Send,
  Unlock,
} from 'lucide-react';

export const FreeCourseSection: React.FC = () => {
  const [unlocked, setUnlocked] = useState<boolean>(() => {
    try {
      return localStorage.getItem('mark_free_course_unlocked') === 'true';
    } catch {
      return false;
    }
  });
  const [codeInput, setCodeInput] = useState('');
  const [codeError, setCodeError] = useState(false);

  const [activeLessonId, setActiveLessonId] = useState<number>(1);
  const [completedIds, setCompletedIds] = useState<number[]>(() => {
    try {
      const saved = localStorage.getItem('mark_free_course_done');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [hostingTab, setHostingTab] = useState<'cloudflare' | 'github'>('cloudflare');
  const [copiedPromptKey, setCopiedPromptKey] = useState<string | null>(null);

  // Support 1-tap unlock via ?course=MARK2026 or ?unlock=MARK2026 from Telegram pinned post
  useEffect(() => {
    try {
      const params = new URLSearchParams(window.location.search);
      const urlCode = (params.get('course') || params.get('unlock') || '').trim().toUpperCase();
      if (urlCode === COURSE_ACCESS_CODE) {
        setUnlocked(true);
        localStorage.setItem('mark_free_course_unlocked', 'true');
        setTimeout(() => {
          document.getElementById('free-course')?.scrollIntoView({ behavior: 'smooth' });
        }, 250);
      }
    } catch {
      // ignore
    }
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem('mark_free_course_done', JSON.stringify(completedIds));
    } catch {
      // ignore
    }
  }, [completedIds]);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = codeInput.trim().toUpperCase();
    if (cleaned === COURSE_ACCESS_CODE) {
      setUnlocked(true);
      setCodeError(false);
      try {
        localStorage.setItem('mark_free_course_unlocked', 'true');
      } catch {
        // ignore
      }
    } else {
      setCodeError(true);
    }
  };

  const activeLesson =
    COURSE_LESSONS.find((l) => l.id === activeLessonId) || COURSE_LESSONS[0];
  const progressPct = Math.round((completedIds.length / COURSE_LESSONS.length) * 100);

  const toggleLessonComplete = (id: number) => {
    const isAlreadyDone = completedIds.includes(id);
    if (isAlreadyDone) {
      setCompletedIds((prev) => prev.filter((item) => item !== id));
    } else {
      setCompletedIds((prev) => [...prev, id]);
      if (id < COURSE_LESSONS.length) {
        setActiveLessonId(id + 1);
      }
    }
  };

  const copyText = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedPromptKey(key);
    setTimeout(() => setCopiedPromptKey(null), 2000);
  };

  return (
    <section id="free-course" className="py-14 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
            {unlocked ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
            <span>{unlocked ? 'Доступ открыт • 5 практических уроков' : 'Бесплатный старт за подписку'}</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#1D1D1F]">
            Курс для новичков: первый проект и бесплатный хостинг за один вечер
          </h2>
          <p className="text-sm sm:text-base text-[#6E6E73]">
            Знакомство с современными нейросетями без воды, рабочие шаблоны промптов, починка косяков и пошаговая публикация твоего первого веб-аппа на Cloudflare Pages или GitHub Pages.
          </p>
        </div>

        {!unlocked ? (
          /* Locked State: Program overview + Telegram subscription code gate */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-7 apple-card rounded-[28px] p-6 sm:p-8 space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#6E6E73]">
                  Что внутри курса
                </span>
                <span className="text-xs font-medium text-[#1D1D1F]">~35–40 минут практики</span>
              </div>

              <div className="space-y-2.5">
                {COURSE_LESSONS.map((lesson) => (
                  <div
                    key={lesson.id}
                    className="flex items-start justify-between gap-3 p-3.5 rounded-2xl bg-[#F5F5F7]/80 border border-black/[0.04]"
                  >
                    <div className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full bg-white border border-black/10 text-xs font-semibold text-[#1D1D1F] flex items-center justify-center shrink-0 mt-0.5">
                        {lesson.id}
                      </span>
                      <div>
                        <div className="text-sm font-semibold text-[#1D1D1F] leading-snug">
                          {lesson.title}
                        </div>
                        <div className="text-xs text-[#6E6E73] mt-0.5">{lesson.summary}</div>
                      </div>
                    </div>
                    <span className="text-[11px] text-[#6E6E73] shrink-0">{lesson.duration}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 apple-card rounded-[28px] p-6 sm:p-8 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <div className="w-11 h-11 rounded-2xl bg-[#0071E3]/10 text-[#0071E3] flex items-center justify-center">
                  <KeyRound className="w-5 h-5" />
                </div>

                <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1D1D1F]">
                  Забери доступ бесплатно за подписку на канал
                </h3>

                <div className="space-y-3 text-sm text-[#6E6E73] leading-relaxed">
                  <p>
                    — шаг 1: открой канал{' '}
                    <a
                      href={TELEGRAM_CHANNEL_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#0071E3] font-medium hover:underline"
                    >
                      t.me/markVibeCode
                    </a>{' '}
                    и подпишись
                  </p>
                  <p>
                    — шаг 2: в закреплённом сообщении лежит прямая ссылка в один клик и короткий ключ доступа к урокам
                  </p>
                </div>

                <a
                  href={TELEGRAM_CHANNEL_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-sm font-medium transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>Перейти в t.me/markVibeCode за кодом</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>
              </div>

              <form onSubmit={handleUnlock} className="pt-5 border-t border-black/[0.06] space-y-3">
                <label className="block text-xs font-medium text-[#6E6E73]">
                  Уже подписался? Введи код из закрепа канала:
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={codeInput}
                    onChange={(e) => {
                      setCodeInput(e.target.value);
                      setCodeError(false);
                    }}
                    placeholder="Код из закрепа..."
                    className={`flex-1 rounded-xl bg-[#F5F5F7] px-3.5 py-2.5 text-sm font-mono uppercase text-[#1D1D1F] placeholder:normal-case placeholder-[#6E6E73] border focus:outline-none ${
                      codeError
                        ? 'border-rose-400 focus:ring-2 focus:ring-rose-200'
                        : 'border-black/[0.06] focus:ring-2 focus:ring-[#0071E3]/30'
                    }`}
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-xl bg-[#1D1D1F] hover:bg-black text-white text-xs sm:text-sm font-medium transition-colors cursor-pointer shrink-0"
                  >
                    Открыть курс
                  </button>
                </div>
                {codeError && (
                  <p className="text-xs text-rose-600">
                    Код не подошёл. Проверь закреплённый пост в t.me/markVibeCode и попробуй ещё раз.
                  </p>
                )}
              </form>
            </div>
          </div>
        ) : (
          /* Unlocked State: Full Interactive 5-Lesson Course Player */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Sidebar navigation */}
            <aside className="lg:col-span-4 apple-card rounded-[28px] p-5 space-y-4">
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#6E6E73]">Твой прогресс</span>
                  <span className="font-semibold text-[#1D1D1F]">
                    {completedIds.length} из {COURSE_LESSONS.length} ({progressPct}%)
                  </span>
                </div>
                <div className="h-2 rounded-full bg-[#F5F5F7] overflow-hidden">
                  <div
                    style={{ width: `${progressPct}%` }}
                    className="h-full bg-[#0071E3] rounded-full transition-all duration-300"
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                {COURSE_LESSONS.map((lesson) => {
                  const isActive = lesson.id === activeLesson.id;
                  const isDone = completedIds.includes(lesson.id);
                  return (
                    <button
                      key={lesson.id}
                      type="button"
                      onClick={() => setActiveLessonId(lesson.id)}
                      className={`w-full flex items-start gap-3 p-3 rounded-2xl text-left transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#1D1D1F] text-white'
                          : 'bg-[#F5F5F7]/70 hover:bg-[#F5F5F7] text-[#1D1D1F]'
                      }`}
                    >
                      <span
                        className={`mt-0.5 w-5 h-5 rounded-full flex items-center justify-center text-[11px] font-semibold shrink-0 ${
                          isDone
                            ? 'bg-emerald-500 text-white'
                            : isActive
                            ? 'bg-white/20 text-white'
                            : 'bg-white text-[#6E6E73] border border-black/10'
                        }`}
                      >
                        {isDone ? <Check className="w-3 h-3 stroke-[3]" /> : lesson.id}
                      </span>
                      <div className="min-w-0">
                        <div className="text-xs font-semibold leading-snug">{lesson.title}</div>
                        <div
                          className={`text-[11px] mt-0.5 ${
                            isActive ? 'text-white/70' : 'text-[#6E6E73]'
                          }`}
                        >
                          {lesson.duration}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </aside>

            {/* Active Lesson Content */}
            <div className="lg:col-span-8 apple-card rounded-[28px] p-6 sm:p-9 space-y-6 text-left">
              <div className="space-y-2 border-b border-black/[0.06] pb-5">
                <div className="flex items-center justify-between text-xs text-[#6E6E73]">
                  <span className="font-semibold text-[#0071E3]">{activeLesson.tag}</span>
                  <span>Время на шаг: {activeLesson.duration}</span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1D1D1F]">
                  {activeLesson.title}
                </h3>
                <p className="text-sm text-[#6E6E73] leading-relaxed">{activeLesson.summary}</p>
              </div>

              {/* Paragraphs */}
              <div className="space-y-3 text-sm sm:text-[15px] text-[#1D1D1F] leading-relaxed">
                {activeLesson.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>

              {/* Em-dash list */}
              {activeLesson.bullets && (
                <div className="rounded-2xl bg-[#F5F5F7] p-4 sm:p-5 space-y-2.5 border border-black/[0.04]">
                  {activeLesson.bullets.map((b, idx) => (
                    <div key={idx} className="text-xs sm:text-sm text-[#1D1D1F] leading-relaxed">
                      — {b}
                    </div>
                  ))}
                </div>
              )}

              {/* Prompt examples */}
              {activeLesson.prompts &&
                activeLesson.prompts.map((pr, idx) => {
                  const key = `${activeLesson.id}-${idx}`;
                  return (
                    <div
                      key={key}
                      className="rounded-2xl border border-black/[0.08] bg-white p-4 sm:p-5 space-y-3"
                    >
                      <div className="text-sm font-semibold text-[#1D1D1F]">{pr.title}</div>

                      {pr.badExample && (
                        <div className="rounded-xl bg-rose-50/70 border border-rose-200/70 p-3 text-xs text-rose-900">
                          <span className="font-semibold">Сырой запрос (даст кашу):</span> «{pr.badExample}»
                        </div>
                      )}

                      <div className="rounded-xl bg-[#F5F5F7] p-3.5 border border-black/[0.05] space-y-2.5">
                        <div className="flex items-center justify-between">
                          <span className="text-[11px] font-semibold uppercase tracking-wider text-[#6E6E73]">
                            Рабочий промпт Марка
                          </span>
                          <button
                            type="button"
                            onClick={() => copyText(key, pr.goodPrompt)}
                            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-xs font-medium transition-colors cursor-pointer"
                          >
                            {copiedPromptKey === key ? (
                              <Check className="w-3 h-3" />
                            ) : (
                              <Copy className="w-3 h-3" />
                            )}
                            {copiedPromptKey === key ? 'Скопировано' : 'Скопировать промпт'}
                          </button>
                        </div>
                        <pre className="text-xs font-mono text-[#1D1D1F] whitespace-pre-wrap leading-relaxed">
                          {pr.goodPrompt}
                        </pre>
                      </div>

                      <div className="text-xs text-[#6E6E73]">
                        <strong className="text-[#1D1D1F]">Результат на экране:</strong> {pr.whatYouGet}
                      </div>
                    </div>
                  );
                })}

              {/* Lesson 5: Hosting Tabs (Cloudflare Pages vs GitHub Pages) */}
              {activeLesson.hostingTabs && (
                <div className="space-y-4">
                  <div className="inline-flex p-1 rounded-2xl bg-[#F5F5F7] border border-black/[0.06]">
                    {activeLesson.hostingTabs.map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setHostingTab(tab.id)}
                        className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                          hostingTab === tab.id
                            ? 'bg-white text-[#1D1D1F] shadow-xs'
                            : 'text-[#6E6E73] hover:text-[#1D1D1F]'
                        }`}
                      >
                        {tab.title}
                      </button>
                    ))}
                  </div>

                  {activeLesson.hostingTabs
                    .filter((t) => t.id === hostingTab)
                    .map((tab) => (
                      <div
                        key={tab.id}
                        className="rounded-2xl bg-[#F5F5F7] p-5 border border-black/[0.05] space-y-3"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="px-2.5 py-1 rounded-full bg-white text-xs font-semibold text-[#0071E3] border border-black/[0.05]">
                            {tab.badge}
                          </span>
                          <span className="text-xs text-[#6E6E73]">Занимает: {tab.duration}</span>
                        </div>
                        <p className="text-xs sm:text-sm text-[#6E6E73]">{tab.summary}</p>
                        <div className="space-y-2 pt-1">
                          {tab.steps.map((st, i) => (
                            <div
                              key={i}
                              className="flex items-start gap-3 p-3 rounded-xl bg-white border border-black/[0.04] text-xs sm:text-sm text-[#1D1D1F]"
                            >
                              <span className="w-5 h-5 rounded-full bg-[#F5F5F7] text-xs font-bold text-[#1D1D1F] flex items-center justify-center shrink-0 mt-0.5">
                                {i + 1}
                              </span>
                              <span className="leading-relaxed">{st}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                </div>
              )}

              {/* Practice Task Box */}
              <div className="rounded-2xl bg-[#0071E3]/[0.06] border border-[#0071E3]/25 p-4 sm:p-5 space-y-1.5">
                <div className="text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
                  {activeLesson.practiceTask.title}
                </div>
                <p className="text-xs sm:text-sm text-[#1D1D1F] leading-relaxed">
                  {activeLesson.practiceTask.instruction}
                </p>
              </div>

              {/* Footer navigation */}
              <div className="pt-4 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => toggleLessonComplete(activeLesson.id)}
                  className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                    completedIds.includes(activeLesson.id)
                      ? 'bg-emerald-100 text-emerald-800'
                      : 'bg-[#1D1D1F] hover:bg-black text-white'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>
                    {completedIds.includes(activeLesson.id)
                      ? 'Урок отмечен пройденным'
                      : activeLesson.id < COURSE_LESSONS.length
                      ? 'Готово, перейти к следующему уроку'
                      : 'Завершить бесплатный курс'}
                  </span>
                  {!completedIds.includes(activeLesson.id) &&
                    activeLesson.id < COURSE_LESSONS.length && <ArrowRight className="w-4 h-4" />}
                </button>

                <a
                  href={TELEGRAM_CHANNEL_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs font-medium text-[#6E6E73] hover:text-[#1D1D1F] transition-colors"
                >
                  Вопросы по шагу — в комментариях канала →
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

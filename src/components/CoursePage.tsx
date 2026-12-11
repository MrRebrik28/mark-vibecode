import React, { useEffect, useState } from 'react';
import {
  COURSE_ACCESS_CODE,
  COURSE_LESSONS,
  CourseCallout,
  TELEGRAM_CHANNEL_URL,
} from '../data/courseData';
import { CourseVisual } from './CourseVisuals';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  KeyRound,
  Lightbulb,
  Printer,
  Send,
  Sparkles,
} from 'lucide-react';

interface CoursePageProps {
  unlocked: boolean;
  onUnlock: () => void;
  onBackHome: () => void;
  printBookMode?: boolean;
}

const CalloutBox: React.FC<{ callout: CourseCallout }> = ({ callout }) => {
  const styles =
    callout.type === 'mistake'
      ? {
          wrap: 'bg-rose-50/75 border-rose-200/80',
          iconWrap: 'bg-rose-100 text-rose-700',
          title: 'text-rose-900',
          Icon: AlertTriangle,
        }
      : callout.type === 'lifehack'
      ? {
          wrap: 'bg-emerald-50/75 border-emerald-200/80',
          iconWrap: 'bg-emerald-100 text-emerald-700',
          title: 'text-emerald-950',
          Icon: Sparkles,
        }
      : {
          wrap: 'bg-[#0071E3]/[0.05] border-[#0071E3]/25',
          iconWrap: 'bg-[#0071E3]/15 text-[#0071E3]',
          title: 'text-[#1D1D1F]',
          Icon: Lightbulb,
        };

  const { Icon } = styles;

  return (
    <div className={`rounded-2xl border p-4 sm:p-5 flex items-start gap-3.5 my-4 break-inside-avoid ${styles.wrap}`}>
      <div className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 ${styles.iconWrap}`}>
        <Icon className="w-4 h-4" />
      </div>
      <div className="space-y-1 text-left">
        <div className={`text-xs sm:text-sm font-bold ${styles.title}`}>{callout.title}</div>
        <p className="text-xs sm:text-sm text-[#1D1D1F]/85 leading-relaxed">{callout.body}</p>
      </div>
    </div>
  );
};

export const CoursePage: React.FC<CoursePageProps> = ({
  unlocked,
  onUnlock,
  onBackHome,
  printBookMode = false,
}) => {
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
  const [checkedTasks, setCheckedTasks] = useState<Record<string, boolean>>(() => {
    try {
      const saved = localStorage.getItem('mark_free_course_checks');
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });
  const [hostingTab, setHostingTab] = useState<'cloudflare' | 'github'>('cloudflare');
  const [copiedKey, setCopiedKey] = useState<string | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [activeLessonId]);

  useEffect(() => {
    try {
      localStorage.setItem('mark_free_course_done', JSON.stringify(completedIds));
    } catch {
      // ignore
    }
  }, [completedIds]);

  useEffect(() => {
    try {
      localStorage.setItem('mark_free_course_checks', JSON.stringify(checkedTasks));
    } catch {
      // ignore
    }
  }, [checkedTasks]);

  const handleSubmitCode = (e: React.FormEvent) => {
    e.preventDefault();
    if (codeInput.trim().toUpperCase() === COURSE_ACCESS_CODE) {
      setCodeError(false);
      onUnlock();
    } else {
      setCodeError(true);
    }
  };

  const copyPrompt = (key: string, text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedKey(key);
    setTimeout(() => setCopiedKey(null), 2000);
  };

  const toggleLessonDone = (id: number) => {
    const exists = completedIds.includes(id);
    if (exists) {
      setCompletedIds((prev) => prev.filter((item) => item !== id));
    } else {
      setCompletedIds((prev) => [...prev, id]);
      if (id < COURSE_LESSONS.length) {
        setActiveLessonId(id + 1);
      }
    }
  };

  const activeLesson =
    COURSE_LESSONS.find((l) => l.id === activeLessonId) || COURSE_LESSONS[0];
  const progressPct = Math.round((completedIds.length / COURSE_LESSONS.length) * 100);

  // Full printable book view (used both for @media print and for headless PDF generation via ?print=pdf)
  const renderPrintableBook = () => (
    <div className={printBookMode ? 'block bg-white text-[#1D1D1F] max-w-4xl mx-auto px-6 py-8' : 'hidden print:block bg-white text-[#1D1D1F]'}>
      {/* Cover Page */}
      <div className="min-h-[220mm] flex flex-col justify-between border border-black/10 rounded-3xl p-10 bg-[#F5F5F7]">
        <div className="flex items-center justify-between text-xs text-[#6E6E73]">
          <span className="font-bold text-[#1D1D1F]">МАРК / нейросети и кодинг</span>
          <span>Бесплатный практический курс • PDF-издание</span>
        </div>

        <div className="space-y-5 my-12">
          <div className="inline-block px-3.5 py-1 rounded-full bg-white border border-black/10 text-xs font-semibold text-[#0071E3]">
            5 подробных уроков • Практика без кода
          </div>
          <h1 className="text-4xl font-bold tracking-tight text-[#1D1D1F] leading-tight">
            Первый цифровой проект на нейросетях и бесплатный хостинг за один вечер
          </h1>
          <p className="text-base text-[#6E6E73] leading-relaxed max-w-2xl">
            Карта современных моделей, формула рабочего промпта, приём отладки через F12, сборка личного веб-аппа в одном файле index.html и пошаговая публикация на Cloudflare Pages и GitHub Pages.
          </p>
        </div>

        <div className="space-y-2 border-t border-black/10 pt-6">
          <div className="text-xs font-semibold uppercase tracking-wider text-[#6E6E73]">Содержание</div>
          {COURSE_LESSONS.map((l) => (
            <div key={l.id} className="flex items-center justify-between text-sm">
              <span>
                <strong>{l.id}.</strong> {l.title}
              </span>
              <span className="text-xs text-[#6E6E73]">{l.duration}</span>
            </div>
          ))}
          <div className="pt-4 text-xs text-[#6E6E73]">
            Telegram-канал автора: <strong className="text-[#1D1D1F]">t.me/markVibeCode</strong> • Интерактивная версия: <strong className="text-[#1D1D1F]">mrrebrik28.github.io/mark-vibecode</strong>
          </div>
        </div>
      </div>

      {/* All 5 Lessons */}
      {COURSE_LESSONS.map((lesson) => (
        <article key={lesson.id} className="page-break-before pt-6 space-y-5">
          <div className="border-b border-black/10 pb-4 space-y-1.5">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
              {lesson.tag} • {lesson.duration}
            </div>
            <h2 className="text-2xl font-bold tracking-tight text-[#1D1D1F]">{lesson.title}</h2>
            <p className="text-sm text-[#6E6E73]">{lesson.summary}</p>
          </div>

          {lesson.sections.map((sec, idx) => (
            <div key={idx} className="space-y-3">
              <h3 className="text-lg font-bold text-[#1D1D1F]">{sec.heading}</h3>
              {sec.paragraphs.map((p, pIdx) => (
                <p key={pIdx} className="text-sm text-[#1D1D1F] leading-relaxed">
                  {p}
                </p>
              ))}
              {sec.bullets && (
                <div className="rounded-2xl bg-[#F5F5F7] p-4 space-y-1.5 border border-black/[0.06]">
                  {sec.bullets.map((b, bIdx) => (
                    <div key={bIdx} className="text-xs leading-relaxed">
                      — {b}
                    </div>
                  ))}
                </div>
              )}
              {sec.visualId && (
                <CourseVisual visualId={sec.visualId} caption={sec.visualCaption} />
              )}
              {sec.callout && <CalloutBox callout={sec.callout} />}
            </div>
          ))}

          {lesson.prompts &&
            lesson.prompts.map((pr, idx) => (
              <div key={idx} className="rounded-2xl border border-black/10 p-4 space-y-2.5 break-inside-avoid">
                <div className="text-sm font-bold text-[#1D1D1F]">{pr.title}</div>
                {pr.badExample && (
                  <div className="rounded-xl bg-rose-50 p-2.5 text-xs text-rose-900">
                    <strong>Сырой запрос:</strong> «{pr.badExample}»
                  </div>
                )}
                <pre className="rounded-xl bg-[#F5F5F7] p-3 text-[11px] font-mono whitespace-pre-wrap leading-relaxed text-[#1D1D1F]">
                  {pr.goodPrompt}
                </pre>
                <div className="text-xs text-[#6E6E73]">
                  <strong className="text-[#1D1D1F]">Результат:</strong> {pr.whatYouGet}
                </div>
              </div>
            ))}

          {lesson.hostingTabs &&
            lesson.hostingTabs.map((tab) => (
              <div key={tab.id} className="rounded-2xl bg-[#F5F5F7] p-4 border border-black/[0.06] space-y-2.5 break-inside-avoid">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-bold text-[#1D1D1F]">{tab.title}</div>
                  <span className="text-xs font-medium text-[#0071E3]">{tab.duration}</span>
                </div>
                <p className="text-xs text-[#6E6E73]">{tab.summary}</p>
                <CourseVisual
                  visualId={tab.id === 'cloudflare' ? 'cloudflare-deploy-ui' : 'github-deploy-ui'}
                />
                <div className="space-y-1.5">
                  {tab.steps.map((st, sIdx) => (
                    <div key={sIdx} className="text-xs text-[#1D1D1F] leading-relaxed">
                      <strong>{sIdx + 1}.</strong> {st}
                    </div>
                  ))}
                </div>
              </div>
            ))}

          <div className="rounded-2xl bg-[#0071E3]/[0.06] border border-[#0071E3]/25 p-4 space-y-2 break-inside-avoid">
            <div className="text-xs font-bold uppercase tracking-wider text-[#0071E3]">
              {lesson.practiceTask.title}
            </div>
            <p className="text-xs text-[#1D1D1F] leading-relaxed">{lesson.practiceTask.instruction}</p>
            <div className="space-y-1 pt-1">
              {lesson.practiceTask.checklist.map((item, cIdx) => (
                <div key={cIdx} className="text-xs text-[#1D1D1F]">
                  ☐ {item}
                </div>
              ))}
            </div>
          </div>
        </article>
      ))}
    </div>
  );

  if (printBookMode) {
    return renderPrintableBook();
  }

  return (
    <div className="min-h-screen bg-[#F5F5F7] text-[#1D1D1F]">
      {/* Top Course Navigation */}
      <header className="sticky top-0 z-40 apple-glass border-b border-black/[0.06] print:hidden">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={onBackHome}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#6E6E73] hover:text-[#1D1D1F] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>На главную</span>
          </button>

          <div className="hidden md:flex items-center gap-2 text-xs font-semibold text-[#1D1D1F]">
            <BookOpen className="w-3.5 h-3.5 text-[#0071E3]" />
            <span>Бесплатный курс • МАРК / нейросети и кодинг</span>
          </div>

          <div className="flex items-center gap-2">
            {unlocked && (
              <>
                <a
                  href="./course/Mark_VibeCode_Course.pdf"
                  download="Mark_VibeCode_Course.pdf"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-xs font-medium transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Скачать PDF</span>
                </a>
                <button
                  type="button"
                  onClick={() => window.print()}
                  title="Открыть печать / сохранить свой PDF"
                  className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white hover:bg-black/[0.04] text-[#1D1D1F] text-xs font-medium border border-black/10 transition-colors cursor-pointer"
                >
                  <Printer className="w-3.5 h-3.5" />
                  <span>Печать</span>
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Main Interactive Screen View */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 sm:py-12 print:hidden">
        {!unlocked ? (
          <div className="max-w-xl mx-auto apple-card rounded-[32px] p-7 sm:p-10 space-y-6 text-left">
            <div className="w-12 h-12 rounded-2xl bg-[#0071E3]/10 text-[#0071E3] flex items-center justify-center">
              <KeyRound className="w-6 h-6" />
            </div>
            <div className="space-y-2">
              <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1D1D1F]">
                Открой доступ к курсу и PDF-учебнику
              </h1>
              <p className="text-sm text-[#6E6E73] leading-relaxed">
                Курс бесплатный для подписчиков канала <strong className="text-[#1D1D1F]">t.me/markVibeCode</strong>. Код доступа и прямая ссылка в один клик лежат в закреплённом сообщении.
              </p>
            </div>

            <a
              href={TELEGRAM_CHANNEL_URL}
              target="_blank"
              rel="noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-sm font-medium transition-colors"
            >
              <Send className="w-4 h-4" />
              <span>Открыть t.me/markVibeCode</span>
              <ExternalLink className="w-3.5 h-3.5 opacity-80" />
            </a>

            <form onSubmit={handleSubmitCode} className="pt-5 border-t border-black/[0.06] space-y-3">
              <label className="block text-xs font-medium text-[#6E6E73]">
                Введи код из закрепа канала:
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
                  className="flex-1 rounded-xl bg-[#F5F5F7] px-4 py-2.5 text-sm font-mono uppercase text-[#1D1D1F] border border-black/[0.08] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/30"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-[#1D1D1F] hover:bg-black text-white text-sm font-medium transition-colors cursor-pointer"
                >
                  Войти
                </button>
              </div>
              {codeError && (
                <p className="text-xs text-rose-600">
                  Код не подошёл — загляни в закреплённый пост t.me/markVibeCode.
                </p>
              )}
            </form>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            {/* Sidebar */}
            <aside className="lg:col-span-4 lg:sticky lg:top-20 space-y-4">
              <div className="apple-card rounded-[28px] p-5 space-y-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-medium text-[#6E6E73]">Прогресс курса</span>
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

                <nav className="space-y-1.5">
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
                </nav>
              </div>

              {/* PDF Download Card */}
              <div className="apple-card rounded-[24px] p-5 space-y-3 text-left">
                <div className="text-xs font-semibold text-[#1D1D1F]">Забрать конспект в PDF</div>
                <p className="text-xs text-[#6E6E73] leading-relaxed">
                  Все 5 уроков, схемы, скриншоты, шаблоны промптов и инструкции по хостингу в одном файле — удобно открыть оффлайн или переслать себе в Избранное.
                </p>
                <a
                  href="./course/Mark_VibeCode_Course.pdf"
                  download="Mark_VibeCode_Course.pdf"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-[#F5F5F7] hover:bg-black/[0.07] text-[#1D1D1F] text-xs font-semibold border border-black/[0.06] transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-[#0071E3]" />
                  <span>Скачать весь курс (PDF)</span>
                </a>
              </div>
            </aside>

            {/* Detailed Lesson Reader */}
            <article className="lg:col-span-8 apple-card rounded-[32px] p-6 sm:p-10 space-y-8 text-left">
              <div className="space-y-2.5 border-b border-black/[0.06] pb-6">
                <div className="flex items-center justify-between text-xs text-[#6E6E73]">
                  <span className="font-semibold text-[#0071E3]">{activeLesson.tag}</span>
                  <span>Время изучения: {activeLesson.duration}</span>
                </div>
                <h1 className="text-2xl sm:text-4xl font-bold tracking-[-0.025em] text-[#1D1D1F] leading-tight">
                  {activeLesson.title}
                </h1>
                <p className="text-sm sm:text-base text-[#6E6E73] leading-relaxed">
                  {activeLesson.summary}
                </p>
              </div>

              {/* Rich Sub-sections */}
              <div className="space-y-8">
                {activeLesson.sections.map((sec, idx) => (
                  <section key={idx} className="space-y-3.5">
                    <h2 className="text-lg sm:text-xl font-bold tracking-tight text-[#1D1D1F]">
                      {sec.heading}
                    </h2>

                    <div className="space-y-3 text-sm sm:text-[15px] text-[#1D1D1F]/90 leading-relaxed">
                      {sec.paragraphs.map((p, pIdx) => (
                        <p key={pIdx}>{p}</p>
                      ))}
                    </div>

                    {sec.bullets && (
                      <div className="rounded-2xl bg-[#F5F5F7] p-4 sm:p-5 space-y-2.5 border border-black/[0.04]">
                        {sec.bullets.map((b, bIdx) => (
                          <div key={bIdx} className="text-xs sm:text-sm text-[#1D1D1F] leading-relaxed">
                            — {b}
                          </div>
                        ))}
                      </div>
                    )}

                    {sec.visualId && (
                      <CourseVisual visualId={sec.visualId} caption={sec.visualCaption} />
                    )}

                    {sec.callout && <CalloutBox callout={sec.callout} />}
                  </section>
                ))}
              </div>

              {/* Prompts Section */}
              {activeLesson.prompts && (
                <div className="space-y-4 pt-2">
                  <h2 className="text-lg sm:text-xl font-bold tracking-tight text-[#1D1D1F]">
                    Готовые промпты из урока
                  </h2>
                  {activeLesson.prompts.map((pr, idx) => {
                    const key = `${activeLesson.id}-${idx}`;
                    return (
                      <div
                        key={key}
                        className="rounded-2xl border border-black/[0.08] bg-white p-4 sm:p-5 space-y-3"
                      >
                        <div className="text-sm font-semibold text-[#1D1D1F]">{pr.title}</div>

                        {pr.badExample && (
                          <div className="rounded-xl bg-rose-50/75 border border-rose-200/75 p-3 text-xs text-rose-900">
                            <span className="font-semibold">Сырой запрос (даст шаблонную кашу):</span> «{pr.badExample}»
                          </div>
                        )}

                        <div className="rounded-xl bg-[#F5F5F7] p-3.5 border border-black/[0.05] space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-semibold uppercase tracking-wider text-[#6E6E73]">
                              Рабочий промпт Марка
                            </span>
                            <button
                              type="button"
                              onClick={() => copyPrompt(key, pr.goodPrompt)}
                              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-xs font-medium transition-colors cursor-pointer"
                            >
                              {copiedKey === key ? (
                                <Check className="w-3 h-3" />
                              ) : (
                                <Copy className="w-3 h-3" />
                              )}
                              {copiedKey === key ? 'Скопировано' : 'Скопировать'}
                            </button>
                          </div>
                          <pre className="text-xs font-mono text-[#1D1D1F] whitespace-pre-wrap leading-relaxed">
                            {pr.goodPrompt}
                          </pre>
                        </div>

                        <div className="text-xs text-[#6E6E73]">
                          <strong className="text-[#1D1D1F]">Что получишь на экране:</strong> {pr.whatYouGet}
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}

              {/* Lesson 5: Hosting Interactive Switcher + Visuals */}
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
                        className="rounded-2xl bg-[#F5F5F7] p-5 border border-black/[0.05] space-y-4"
                      >
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="px-2.5 py-1 rounded-full bg-white text-xs font-semibold text-[#0071E3] border border-black/[0.05]">
                            {tab.badge}
                          </span>
                          <span className="text-xs text-[#6E6E73]">Занимает: {tab.duration}</span>
                        </div>
                        <p className="text-xs sm:text-sm text-[#6E6E73] leading-relaxed">
                          {tab.summary}
                        </p>

                        <CourseVisual
                          visualId={tab.id === 'cloudflare' ? 'cloudflare-deploy-ui' : 'github-deploy-ui'}
                          caption={
                            tab.id === 'cloudflare'
                              ? 'Зона прямой загрузки папки в Cloudflare Pages — без терминала и Git'
                              : 'Включение бесплатного хостинга GitHub Pages в настройках репозитория'
                          }
                        />

                        <div className="space-y-2">
                          {tab.steps.map((st, i) => (
                            <div
                              key={i}
                              className="flex items-start gap-3 p-3.5 rounded-xl bg-white border border-black/[0.04] text-xs sm:text-sm text-[#1D1D1F]"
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

              {/* Interactive Practice Checklist */}
              <div className="rounded-2xl bg-[#0071E3]/[0.05] border border-[#0071E3]/25 p-5 sm:p-6 space-y-3.5">
                <div className="text-xs font-bold uppercase tracking-wider text-[#0071E3]">
                  {activeLesson.practiceTask.title}
                </div>
                <p className="text-xs sm:text-sm text-[#1D1D1F] leading-relaxed">
                  {activeLesson.practiceTask.instruction}
                </p>
                <div className="space-y-2 pt-1">
                  {activeLesson.practiceTask.checklist.map((item, idx) => {
                    const key = `${activeLesson.id}-chk-${idx}`;
                    const checked = !!checkedTasks[key];
                    return (
                      <button
                        key={key}
                        type="button"
                        onClick={() =>
                          setCheckedTasks((prev) => ({ ...prev, [key]: !prev[key] }))
                        }
                        className="w-full flex items-center gap-2.5 p-2.5 rounded-xl bg-white/90 hover:bg-white border border-black/[0.05] text-left transition-colors cursor-pointer"
                      >
                        <span
                          className={`w-4 h-4 rounded flex items-center justify-center shrink-0 ${
                            checked
                              ? 'bg-[#0071E3] text-white'
                              : 'border border-black/20 bg-white'
                          }`}
                        >
                          {checked && <Check className="w-3 h-3 stroke-[3]" />}
                        </span>
                        <span
                          className={`text-xs sm:text-sm ${
                            checked ? 'line-through text-[#6E6E73]' : 'text-[#1D1D1F]'
                          }`}
                        >
                          {item}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Bottom Lesson Controls */}
              <div className="pt-5 border-t border-black/[0.06] flex flex-wrap items-center justify-between gap-3">
                {activeLesson.id > 1 ? (
                  <button
                    type="button"
                    onClick={() => setActiveLessonId(activeLesson.id - 1)}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full bg-[#F5F5F7] hover:bg-black/[0.07] text-[#1D1D1F] text-xs font-medium transition-colors cursor-pointer"
                  >
                    <ArrowLeft className="w-3.5 h-3.5" />
                    <span>Предыдущий урок</span>
                  </button>
                ) : (
                  <span />
                )}

                <button
                  type="button"
                  onClick={() => toggleLessonDone(activeLesson.id)}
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
                      ? 'Готово, следующий урок'
                      : 'Завершить бесплатный курс'}
                  </span>
                  {!completedIds.includes(activeLesson.id) &&
                    activeLesson.id < COURSE_LESSONS.length && <ArrowRight className="w-4 h-4" />}
                </button>
              </div>
            </article>
          </div>
        )}
      </main>

      {/* Hidden Print-Ready Full Course Book */}
      {unlocked && renderPrintableBook()}
    </div>
  );
};

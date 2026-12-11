import React, { useState } from 'react';
import {
  COURSE_ACCESS_CODE,
  COURSE_LESSONS,
  TELEGRAM_CHANNEL_URL,
} from '../data/courseData';
import {
  ArrowRight,
  BookOpen,
  Download,
  ExternalLink,
  KeyRound,
  Lock,
  Send,
  Unlock,
} from 'lucide-react';

interface FreeCourseSectionProps {
  unlocked: boolean;
  onUnlock: () => void;
  onOpenCoursePage: () => void;
}

export const FreeCourseSection: React.FC<FreeCourseSectionProps> = ({
  unlocked,
  onUnlock,
  onOpenCoursePage,
}) => {
  const [codeInput, setCodeInput] = useState('');
  const [codeError, setCodeError] = useState(false);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = codeInput.trim().toUpperCase();
    if (cleaned === COURSE_ACCESS_CODE) {
      setCodeError(false);
      onUnlock();
      onOpenCoursePage();
    } else {
      setCodeError(true);
    }
  };

  return (
    <section id="free-course" className="py-14 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-8">
        <div className="max-w-2xl space-y-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#0071E3]">
            {unlocked ? <Unlock className="w-3.5 h-3.5" /> : <Lock className="w-3.5 h-3.5" />}
            <span>
              {unlocked
                ? 'Доступ открыт • Отдельная страница + PDF-учебник'
                : 'Бесплатный старт за подписку'}
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-[-0.025em] text-[#1D1D1F]">
            Курс для новичков: первый проект и бесплатный хостинг за один вечер
          </h2>
          <p className="text-sm sm:text-base text-[#6E6E73]">
            Открывается на отдельной чистой странице: 5 подробных уроков со скриншотами, схемами, разбором частых косяков, готовыми промптами и полной версией в PDF для скачивания.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Course Syllabus Preview */}
          <div className="lg:col-span-7 apple-card rounded-[28px] p-6 sm:p-8 space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-[#6E6E73]">
                Программа курса (5 уроков + PDF)
              </span>
              <span className="text-xs font-medium text-[#1D1D1F]">~55 минут практики</span>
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

          {/* Right Column: Unlocked Launchpad OR Telegram Gate */}
          <div className="lg:col-span-5 apple-card rounded-[28px] p-6 sm:p-8 flex flex-col justify-between gap-6">
            {unlocked ? (
              <div className="space-y-5 my-auto">
                <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-2xl font-bold tracking-tight text-[#1D1D1F]">
                    Доступ открыт — можно начинать
                  </h3>
                  <p className="text-sm text-[#6E6E73] leading-relaxed">
                    Все 5 подробных уроков со скриншотами, схемами, чек-листами и промптами ждут на отдельной странице курса. Также можешь сразу скачать весь конспект в PDF.
                  </p>
                </div>

                <div className="space-y-2.5 pt-2">
                  <button
                    type="button"
                    onClick={onOpenCoursePage}
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-sm font-medium transition-colors cursor-pointer"
                  >
                    <span>Открыть курс на отдельной странице</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>

                  <a
                    href="./course/Mark_VibeCode_Course.pdf"
                    download="Mark_VibeCode_Course.pdf"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-[#F5F5F7] hover:bg-black/[0.07] text-[#1D1D1F] text-sm font-medium border border-black/[0.06] transition-colors"
                  >
                    <Download className="w-4 h-4 text-[#0071E3]" />
                    <span>Скачать весь курс в PDF</span>
                  </a>
                </div>
              </div>
            ) : (
              <>
                <div className="space-y-4">
                  <div className="w-11 h-11 rounded-2xl bg-[#0071E3]/10 text-[#0071E3] flex items-center justify-center">
                    <KeyRound className="w-5 h-5" />
                  </div>

                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1D1D1F]">
                    Забери доступ и PDF бесплатно за подписку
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
                      — шаг 2: возьми короткий ключ из закреплённого поста (или перейди по прямой ссылке оттуда) — откроется отдельная страница со всеми уроками и скачиванием PDF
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
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

import React, { useEffect, useState } from 'react';
import { Bell, Calendar } from 'lucide-react';
import { TELEGRAM_CHANNEL_URL } from '../data/courseData';

const TARGET_DATE = new Date('2026-12-20T10:00:00+07:00').getTime();

export const PaidCourseTeaser: React.FC = () => {
  const [timeLeft, setTimeLeft] = useState(() => Math.max(0, TARGET_DATE - Date.now()));

  useEffect(() => {
    const id = setInterval(() => {
      setTimeLeft(Math.max(0, TARGET_DATE - Date.now()));
    }, 30000);
    return () => clearInterval(id);
  }, []);

  const totalMinutes = Math.floor(timeLeft / 60000);
  const days = Math.floor(totalMinutes / (60 * 24));
  const hours = Math.floor((totalMinutes % (60 * 24)) / 60);
  const minutes = totalMinutes % 60;

  return (
    <section id="stream-2012" className="py-12 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="apple-card rounded-[32px] p-8 sm:p-14 text-center relative overflow-hidden">
          <div className="max-w-2xl mx-auto space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#F5F5F7] border border-black/[0.06] text-xs font-medium text-[#1D1D1F]">
              <Calendar className="w-3.5 h-3.5 text-[#0071E3]" />
              <span>20.12 • Анонс</span>
            </div>

            <h2 className="text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-[#1D1D1F]">
              Первый практический поток по вайбкодингу.
            </h2>

            <p className="text-base sm:text-lg text-[#6E6E73] max-w-xl mx-auto leading-relaxed">
              Открытие доступа — 20 декабря. Стартовая цена для первого набора — всего{' '}
              <strong className="text-[#1D1D1F] font-semibold">299 ₽</strong>. Без воды и растянутых лекций.
            </p>

            {timeLeft > 0 && (
              <div className="pt-2 flex items-center justify-center gap-3 sm:gap-4">
                <div className="w-20 sm:w-24 py-3 rounded-2xl bg-[#F5F5F7] border border-black/[0.05]">
                  <div className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1D1D1F]">
                    {days}
                  </div>
                  <div className="text-[11px] text-[#6E6E73]">дней</div>
                </div>
                <div className="w-20 sm:w-24 py-3 rounded-2xl bg-[#F5F5F7] border border-black/[0.05]">
                  <div className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1D1D1F]">
                    {String(hours).padStart(2, '0')}
                  </div>
                  <div className="text-[11px] text-[#6E6E73]">часов</div>
                </div>
                <div className="w-20 sm:w-24 py-3 rounded-2xl bg-[#F5F5F7] border border-black/[0.05]">
                  <div className="text-2xl sm:text-3xl font-bold tracking-tight text-[#1D1D1F]">
                    {String(minutes).padStart(2, '0')}
                  </div>
                  <div className="text-[11px] text-[#6E6E73]">минут</div>
                </div>
              </div>
            )}

            <div className="pt-3">
              <a
                href={TELEGRAM_CHANNEL_URL}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#1D1D1F] hover:bg-black text-white text-sm font-medium transition-colors"
              >
                <Bell className="w-4 h-4" />
                <span>Не пропустить старт в t.me/markVibeCode</span>
              </a>
              <div className="text-xs text-[#6E6E73] mt-3">
                Ссылка на вход появится в канале 20.12
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

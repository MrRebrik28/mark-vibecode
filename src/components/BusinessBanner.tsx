import React from 'react';
import { MessageSquareText, ArrowUpRight } from 'lucide-react';
import { TELEGRAM_CHANNEL_URL } from '../data/courseData';

export const BusinessBanner: React.FC = () => {
  return (
    <section className="pt-6 pb-16 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto space-y-10">
        <div className="rounded-[28px] bg-white border border-black/[0.06] p-6 sm:p-9 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-2xs">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#0071E3]">
              <MessageSquareText className="w-3.5 h-3.5" />
              <span>Для бизнеса и рабочих команд</span>
            </div>
            <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-[#1D1D1F]">
              Нужен похожий инструмент под вашу рутину или клиентов?
            </h3>
            <p className="text-sm text-[#6E6E73] leading-relaxed">
              Работаю спокойно текстом в чате — без созвонов, многочасовых ВКС и раздутых презентаций. Описываете задачу своими словами, присылаете скриншот таблицы или процесса — собираю рабочий прототип и довожу до живой ссылки.
            </p>
          </div>

          <a
            href={TELEGRAM_CHANNEL_URL}
            target="_blank"
            rel="noreferrer"
            className="shrink-0 inline-flex items-center gap-2 px-5 py-3 rounded-full bg-[#F5F5F7] hover:bg-black/[0.07] text-[#1D1D1F] text-sm font-medium border border-black/[0.06] transition-colors"
          >
            <span>Написать через Telegram</span>
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        <footer className="pt-6 border-t border-black/[0.06] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#6E6E73]">
          <div>
            <strong className="text-[#1D1D1F] font-semibold">МАРК / нейросети и кодинг</strong> — живые цифровые инструменты без лишней теории.
          </div>
          <div className="flex items-center gap-5">
            <a href="#projects" className="hover:text-[#1D1D1F] transition-colors">
              10 проектов
            </a>
            <a href="#free-course" className="hover:text-[#1D1D1F] transition-colors">
              Бесплатный курс
            </a>
            <a
              href={TELEGRAM_CHANNEL_URL}
              target="_blank"
              rel="noreferrer"
              className="hover:text-[#1D1D1F] transition-colors"
            >
              t.me/markVibeCode
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
};

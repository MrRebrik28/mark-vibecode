import React from 'react';
import { AppWindow, Send } from 'lucide-react';
import { TELEGRAM_CHANNEL_URL } from '../data/courseData';

interface NavbarProps {
  isPlannerOpen: boolean;
  onTogglePlanner: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ isPlannerOpen, onTogglePlanner }) => {
  return (
    <header className="sticky top-0 z-40 apple-glass border-b border-black/[0.06]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between gap-4">
        <a href="#" className="flex items-center gap-2.5 group">
          <span className="w-7 h-7 rounded-lg bg-[#1D1D1F] text-white text-xs font-bold flex items-center justify-center tracking-tight">
            М
          </span>
          <span className="text-sm font-semibold tracking-tight text-[#1D1D1F]">
            МАРК <span className="text-[#6E6E73] font-normal">/ нейросети и кодинг</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-6 text-xs font-medium text-[#6E6E73]">
          <a href="#routine-calc" className="hover:text-[#1D1D1F] transition-colors">
            Калькулятор рутины
          </a>
          <a href="#projects" className="hover:text-[#1D1D1F] transition-colors">
            10 проектов
          </a>
          <a href="#free-course" className="hover:text-[#1D1D1F] transition-colors">
            Бесплатный курс
          </a>
          <a href="#stream-2012" className="text-[#0071E3] hover:text-[#0077ED] transition-colors">
            Поток 20.12 • 299 ₽
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onTogglePlanner}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
              isPlannerOpen
                ? 'bg-[#1D1D1F] text-white border-[#1D1D1F]'
                : 'bg-white text-[#1D1D1F] border-black/10 hover:bg-[#F5F5F7]'
            }`}
          >
            <AppWindow className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{isPlannerOpen ? 'Планер открыт' : 'Живой Планер'}</span>
          </button>

          <a
            href={TELEGRAM_CHANNEL_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-xs font-medium transition-colors"
          >
            <Send className="w-3 h-3" />
            <span>Telegram</span>
          </a>
        </div>
      </div>
    </header>
  );
};

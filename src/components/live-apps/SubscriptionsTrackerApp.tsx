import React, { useState, useEffect } from 'react';
import { Plus, Trash2 } from 'lucide-react';

interface SubItem {
  id: number;
  name: string;
  monthly: number;
  dropCandidate: boolean;
}

const DEFAULT_SUBS: SubItem[] = [
  { id: 1, name: 'Нейросети (Pro-подписка)', monthly: 1990, dropCandidate: false },
  { id: 2, name: 'Онлайн-кинотеатр (почти не смотрю)', monthly: 599, dropCandidate: true },
  { id: 3, name: 'Облачное хранилище 2 ТБ', monthly: 699, dropCandidate: false },
  { id: 4, name: 'Старый конструктор сайтов', monthly: 1250, dropCandidate: true },
];

export const SubscriptionsTrackerApp: React.FC = () => {
  const [subs, setSubs] = useState<SubItem[]>(() => {
    try {
      const saved = localStorage.getItem('mark_demo_subs');
      return saved ? JSON.parse(saved) : DEFAULT_SUBS;
    } catch {
      return DEFAULT_SUBS;
    }
  });
  const [name, setName] = useState('');
  const [price, setPrice] = useState('');

  useEffect(() => {
    try {
      localStorage.setItem('mark_demo_subs', JSON.stringify(subs));
    } catch {
      // ignore
    }
  }, [subs]);

  const monthlyTotal = subs.reduce((acc, s) => acc + s.monthly, 0);
  const yearlyTotal = monthlyTotal * 12;
  const yearlySaved = subs
    .filter((s) => s.dropCandidate)
    .reduce((acc, s) => acc + s.monthly * 12, 0);

  const addSub = () => {
    const cleanName = name.trim();
    const numPrice = Number(price);
    if (!cleanName || !numPrice || numPrice <= 0) return;
    setSubs((prev) => [
      ...prev,
      { id: Date.now(), name: cleanName, monthly: numPrice, dropCandidate: false },
    ]);
    setName('');
    setPrice('');
  };

  return (
    <div className="space-y-3.5 text-left">
      <div className="grid grid-cols-3 gap-2">
        <div className="p-2.5 rounded-xl bg-[#F5F5F7]">
          <div className="text-[11px] text-[#6E6E73]">В месяц</div>
          <div className="text-sm sm:text-base font-bold text-[#1D1D1F]">
            {monthlyTotal.toLocaleString('ru-RU')} ₽
          </div>
        </div>
        <div className="p-2.5 rounded-xl bg-[#F5F5F7]">
          <div className="text-[11px] text-[#6E6E73]">Уходит за год</div>
          <div className="text-sm sm:text-base font-bold text-[#1D1D1F]">
            {yearlyTotal.toLocaleString('ru-RU')} ₽
          </div>
        </div>
        <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200/70">
          <div className="text-[11px] text-emerald-700">Можно спасти/год</div>
          <div className="text-sm sm:text-base font-bold text-emerald-800">
            +{yearlySaved.toLocaleString('ru-RU')} ₽
          </div>
        </div>
      </div>

      <div className="space-y-1.5 max-h-[168px] overflow-y-auto pr-0.5">
        {subs.map((sub) => (
          <div
            key={sub.id}
            className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-[#F5F5F7]/80 border border-black/[0.04]"
          >
            <div className="min-w-0 flex-1">
              <div className="text-xs font-medium text-[#1D1D1F] truncate">{sub.name}</div>
              <div className="text-[11px] text-[#6E6E73]">
                {sub.monthly.toLocaleString('ru-RU')} ₽/мес • {(sub.monthly * 12).toLocaleString('ru-RU')} ₽/год
              </div>
            </div>
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() =>
                  setSubs((prev) =>
                    prev.map((s) =>
                      s.id === sub.id ? { ...s, dropCandidate: !s.dropCandidate } : s
                    )
                  )
                }
                className={`px-2 py-1 rounded-lg text-[11px] font-medium transition-colors cursor-pointer ${
                  sub.dropCandidate
                    ? 'bg-amber-100 text-amber-800'
                    : 'bg-white text-[#6E6E73] border border-black/10 hover:text-[#1D1D1F]'
                }`}
              >
                {sub.dropCandidate ? 'Отключить' : 'Оставить'}
              </button>
              <button
                type="button"
                onClick={() => setSubs((prev) => prev.filter((s) => s.id !== sub.id))}
                className="p-1 text-[#6E6E73] hover:text-rose-600 transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center gap-2">
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Сервис..."
          className="flex-1 rounded-xl bg-[#F5F5F7] px-3 py-2 text-xs text-[#1D1D1F] placeholder-[#6E6E73] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/30"
        />
        <input
          type="number"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addSub()}
          placeholder="₽/мес"
          className="w-24 rounded-xl bg-[#F5F5F7] px-3 py-2 text-xs text-[#1D1D1F] placeholder-[#6E6E73] focus:outline-none focus:ring-2 focus:ring-[#0071E3]/30"
        />
        <button
          type="button"
          onClick={addSub}
          className="p-2 rounded-xl bg-[#1D1D1F] hover:bg-black text-white transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

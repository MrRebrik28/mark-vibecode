import React, { useState } from 'react';

export const UnitEconomicsApp: React.FC = () => {
  const [price, setPrice] = useState(3490);
  const [cost, setCost] = useState(1150);
  const [feePct, setFeePct] = useState(18);
  const [shipping, setShipping] = useState(290);
  const [ads, setAds] = useState(420);
  const taxPct = 6;

  const feeRub = Math.round((price * feePct) / 100);
  const taxRub = Math.round((price * taxPct) / 100);
  const totalExpenses = cost + feeRub + shipping + ads + taxRub;
  const netProfit = price - totalExpenses;
  const marginPct = price > 0 ? Math.round((netProfit / price) * 100) : 0;
  const breakEvenPrice = Math.ceil((cost + shipping + ads) / Math.max(0.1, 1 - (feePct + taxPct) / 100));

  const statusColor =
    marginPct >= 20
      ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
      : marginPct > 0
      ? 'bg-amber-50 text-amber-700 border-amber-200'
      : 'bg-rose-50 text-rose-700 border-rose-200';

  return (
    <div className="space-y-4 text-left">
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
        <div className="p-3 rounded-xl bg-[#F5F5F7] border border-black/[0.05]">
          <div className="text-[11px] text-[#6E6E73]">Чистыми с 1 продажи</div>
          <div className={`text-lg font-bold mt-0.5 ${netProfit >= 0 ? 'text-[#1D1D1F]' : 'text-rose-600'}`}>
            {netProfit.toLocaleString('ru-RU')} ₽
          </div>
        </div>
        <div className={`p-3 rounded-xl border ${statusColor}`}>
          <div className="text-[11px] opacity-80">Рентабельность (маржа)</div>
          <div className="text-lg font-bold mt-0.5">{marginPct}%</div>
        </div>
        <div className="p-3 rounded-xl bg-[#F5F5F7] border border-black/[0.05]">
          <div className="text-[11px] text-[#6E6E73]">Точка нуля (мин. цена)</div>
          <div className="text-lg font-bold mt-0.5 text-[#1D1D1F]">
            {breakEvenPrice.toLocaleString('ru-RU')} ₽
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-[#F5F5F7]/70 p-3.5 rounded-2xl border border-black/[0.05]">
        <label className="block">
          <div className="flex justify-between text-xs mb-1">
            <span className="text-[#6E6E73]">Цена продажи</span>
            <span className="font-semibold text-[#1D1D1F]">{price.toLocaleString('ru-RU')} ₽</span>
          </div>
          <input
            type="range"
            min={500}
            max={15000}
            step={100}
            value={price}
            onChange={(e) => setPrice(Number(e.target.value))}
            className="w-full apple-slider"
          />
        </label>

        <label className="block">
          <div className="flex justify-between text-xs mb-1">
            <span className="text-[#6E6E73]">Закупка / себестоимость</span>
            <span className="font-semibold text-[#1D1D1F]">{cost.toLocaleString('ru-RU')} ₽</span>
          </div>
          <input
            type="range"
            min={100}
            max={10000}
            step={50}
            value={cost}
            onChange={(e) => setCost(Number(e.target.value))}
            className="w-full apple-slider"
          />
        </label>

        <label className="block">
          <div className="flex justify-between text-xs mb-1">
            <span className="text-[#6E6E73]">Комиссия площадки</span>
            <span className="font-semibold text-[#1D1D1F]">{feePct}% ({feeRub} ₽)</span>
          </div>
          <input
            type="range"
            min={0}
            max={40}
            step={1}
            value={feePct}
            onChange={(e) => setFeePct(Number(e.target.value))}
            className="w-full apple-slider"
          />
        </label>

        <label className="block">
          <div className="flex justify-between text-xs mb-1">
            <span className="text-[#6E6E73]">Реклама + логистика</span>
            <span className="font-semibold text-[#1D1D1F]">{(ads + shipping).toLocaleString('ru-RU')} ₽</span>
          </div>
          <input
            type="range"
            min={0}
            max={3500}
            step={50}
            value={ads}
            onChange={(e) => setAds(Number(e.target.value))}
            className="w-full apple-slider"
          />
        </label>
      </div>
    </div>
  );
};

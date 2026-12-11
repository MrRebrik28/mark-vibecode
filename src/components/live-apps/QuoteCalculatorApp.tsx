import React, { useState } from 'react';
import { Check, Copy, Zap } from 'lucide-react';

interface QuoteItem {
  id: string;
  label: string;
  price: number;
  days: number;
}

const QUOTE_ITEMS: QuoteItem[] = [
  { id: 'landing', label: 'Одностраничный сайт / лендинг под задачу', price: 12000, days: 2 },
  { id: 'calc', label: 'Интерактивный калькулятор или форма заявки', price: 6500, days: 1 },
  { id: 'tgbot', label: 'Упаковка внутрь Telegram-бота (Mini App)', price: 9000, days: 2 },
  { id: 'sheets', label: 'Связка с Google Таблицами и уведомлениями', price: 5000, days: 1 },
  { id: 'deploy', label: 'Публикация на хостинг + привязка домена', price: 3000, days: 1 },
];

export const QuoteCalculatorApp: React.FC = () => {
  const [selected, setSelected] = useState<string[]>(['landing', 'calc', 'deploy']);
  const [urgent, setUrgent] = useState(false);
  const [discount, setDiscount] = useState(0);
  const [copied, setCopied] = useState(false);

  const toggleItem = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const activeItems = QUOTE_ITEMS.filter((i) => selected.includes(i.id));
  const baseSum = activeItems.reduce((acc, i) => acc + i.price, 0);
  const baseDays = Math.max(1, activeItems.reduce((acc, i) => acc + i.days, 0));
  const urgentMultiplier = urgent ? 1.3 : 1;
  const discounted = Math.round(baseSum * urgentMultiplier * (1 - discount / 100));
  const finalDays = urgent ? Math.max(1, Math.ceil(baseDays * 0.6)) : baseDays;

  const generatedText = [
    'Расчёт по задаче:',
    ...activeItems.map((i) => `— ${i.label}: ${i.price.toLocaleString('ru-RU')} ₽`),
    urgent ? '— Срочный запуск вне очереди: +30%' : null,
    discount > 0 ? `— Персональная скидка: -${discount}%` : null,
    '',
    `Итого: ${discounted.toLocaleString('ru-RU')} ₽`,
    `Срок готовности: ${finalDays} раб. дн.`,
  ]
    .filter((line) => line !== null)
    .join('\n');

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedText);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-left">
      {/* Controls */}
      <div className="space-y-2">
        {QUOTE_ITEMS.map((item) => {
          const isChecked = selected.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggleItem(item.id)}
              className={`w-full flex items-center justify-between gap-3 p-3 rounded-xl border text-left transition-all cursor-pointer ${
                isChecked
                  ? 'bg-[#0071E3]/[0.06] border-[#0071E3]/40 text-[#1D1D1F]'
                  : 'bg-[#F5F5F7]/70 border-black/[0.06] text-[#6E6E73] hover:bg-[#F5F5F7]'
              }`}
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div
                  className={`w-4 h-4 rounded-md flex items-center justify-center shrink-0 transition-colors ${
                    isChecked ? 'bg-[#0071E3] text-white' : 'border border-black/20 bg-white'
                  }`}
                >
                  {isChecked && <Check className="w-3 h-3 stroke-[2.5]" />}
                </div>
                <span className="text-xs font-medium leading-snug truncate">{item.label}</span>
              </div>
              <span className="text-xs font-semibold shrink-0">
                {item.price.toLocaleString('ru-RU')} ₽
              </span>
            </button>
          );
        })}

        <div className="pt-1 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setUrgent((v) => !v)}
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
              urgent
                ? 'bg-[#1D1D1F] text-white border-[#1D1D1F]'
                : 'bg-white text-[#1D1D1F] border-black/10 hover:bg-[#F5F5F7]'
            }`}
          >
            <Zap className="w-3.5 h-3.5" />
            Срочно (+30%)
          </button>

          <div className="flex items-center gap-2 text-xs text-[#6E6E73]">
            <span>Скидка:</span>
            {[0, 10, 15].map((pct) => (
              <button
                key={pct}
                type="button"
                onClick={() => setDiscount(pct)}
                className={`px-2 py-1 rounded-lg font-medium transition-colors cursor-pointer ${
                  discount === pct
                    ? 'bg-[#0071E3] text-white'
                    : 'bg-[#F5F5F7] text-[#1D1D1F] hover:bg-black/10'
                }`}
              >
                {pct}%
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Live Preview */}
      <div className="rounded-2xl bg-[#F5F5F7] p-4 flex flex-col justify-between border border-black/[0.05]">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-[11px] font-medium uppercase tracking-wider text-[#6E6E73]">
              Готовое сообщение в чат
            </span>
            <span className="text-xs font-medium text-[#0071E3]">~{finalDays} дн.</span>
          </div>
          <pre className="text-xs text-[#1D1D1F] whitespace-pre-wrap font-mono leading-relaxed bg-white p-3 rounded-xl border border-black/[0.06]">
            {generatedText}
          </pre>
        </div>

        <div className="mt-3 pt-3 border-t border-black/[0.06] flex items-center justify-between gap-3">
          <div>
            <div className="text-[11px] text-[#6E6E73]">Итоговая сумма</div>
            <div className="text-lg font-bold tracking-tight text-[#1D1D1F]">
              {discounted.toLocaleString('ru-RU')} ₽
            </div>
          </div>
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#0071E3] hover:bg-[#0077ED] text-white text-xs font-medium transition-colors cursor-pointer"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            {copied ? 'Скопировано' : 'Скопировать КП'}
          </button>
        </div>
      </div>
    </div>
  );
};

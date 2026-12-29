import { useEffect, useState } from 'react';
import { Bell, ChevronLeft, ChevronRight, X } from 'lucide-react';
import { BREAKING_NEWS } from '../data/masrawyData';

export function BreakingTicker() {
  const [visible, setVisible] = useState(true);
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!visible) return;
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % BREAKING_NEWS.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [visible]);

  if (!visible) return null;

  const current = BREAKING_NEWS[index];
  const isInternal = current.url.startsWith('#');

  return (
    <div
      className="fixed bottom-0 inset-x-0 z-30 bg-[#1d1d1d] border-t-2 border-[#e03322] text-white shadow-lg no-print"
      role="region"
      aria-label="شريط الأخبار العاجلة"
    >
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-3 px-4 sm:px-6 py-2.5">
        <div className="flex items-center gap-3 min-w-0 flex-1">
          <span className="inline-flex items-center gap-1.5 bg-[#e03322] px-2.5 py-1 text-[11px] font-bold text-white whitespace-nowrap shrink-0">
            <Bell className="h-3 w-3" />
            <span>عاجل</span>
          </span>

          <a
            href={current.url}
            target={isInternal ? undefined : '_blank'}
            rel={isInternal ? undefined : 'noopener noreferrer'}
            className="truncate text-xs sm:text-[13px] font-medium text-neutral-100 hover:text-[#ff8f83] transition-colors"
          >
            <span className="font-bold text-white">{current.prefix}</span>{' '}
            <span>{current.highlight}</span>
          </a>
        </div>

        <div className="flex items-center gap-1 shrink-0">
          <button
            type="button"
            onClick={() => setIndex((prev) => (prev - 1 + BREAKING_NEWS.length) % BREAKING_NEWS.length)}
            aria-label="الخبر السابق"
            className="flex h-7 w-7 items-center justify-center text-neutral-300 hover:bg-white/10 hover:text-white transition-colors"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setIndex((prev) => (prev + 1) % BREAKING_NEWS.length)}
            aria-label="الخبر التالي"
            className="flex h-7 w-7 items-center justify-center text-neutral-300 hover:bg-white/10 hover:text-white transition-colors"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => setVisible(false)}
            aria-label="إغلاق شريط الأخبار العاجلة"
            className="flex h-7 w-7 items-center justify-center text-neutral-400 hover:bg-white/10 hover:text-white transition-colors mr-1"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

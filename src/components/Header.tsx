import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, Flame, Menu, Search } from 'lucide-react';
import { CAIRO_PRAYER_TIMES, TRENDING_KEYWORDS } from '../data/masrawyData';
import { MasrawyLogo } from './MasrawyLogo';

interface HeaderProps {
  onOpenMenu: () => void;
  onOpenSearch: () => void;
  readProgress: number;
}

type ActivePopover = 'gold' | 'currency' | 'prayer' | 'archive' | null;

function HoroscopeIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" className="h-7 w-7 sm:h-9 sm:w-9" aria-hidden="true">
      <circle cx="20" cy="20" r="8.5" stroke="#a3a3a3" strokeWidth="1.6" />
      <path
        d="M20 4.5l2.2 4.8L27.5 6.8l-.6 5.2 5.4.8-3.4 4.1 3.4 4.1-5.4.8.6 5.2-5.3-2.5L20 35.5l-2.2-4.8-5.3 2.5.6-5.2-5.4-.8 3.4-4.1-3.4-4.1 5.4-.8-.6-5.2 5.3 2.5L20 4.5Z"
        stroke="#b5b5b5"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function GoldBarsIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" className="h-7 w-7 sm:h-9 sm:w-9" aria-hidden="true">
      <path d="M20 6v4M12.5 9.5l2.5 2.5M27.5 9.5L25 12" stroke="#facc15" strokeWidth="2" strokeLinecap="round" />
      <path d="M14.5 16h11l2.5 7H12l2.5-7Z" stroke="#facc15" strokeWidth="2" strokeLinejoin="round" />
      <path d="M9 23h11l2.5 7H6.5L9 23ZM20 23h11l2.5 7h-11L20 23Z" stroke="#facc15" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

function CurrencyExchangeIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" className="h-7 w-7 sm:h-9 sm:w-9" aria-hidden="true">
      <circle cx="14.5" cy="14" r="7.5" stroke="#ef4444" strokeWidth="1.9" />
      <text x="14.5" y="18" textAnchor="middle" fill="#ef4444" fontSize="10.5" fontWeight="700" fontFamily="sans-serif">
        $
      </text>
      <circle cx="25.5" cy="25.5" r="7.5" stroke="#ef4444" strokeWidth="1.9" />
      <text x="25.5" y="29.5" textAnchor="middle" fill="#ef4444" fontSize="10.5" fontWeight="700" fontFamily="sans-serif">
        £
      </text>
      <path d="M24 8.5c4 1 6.5 4.2 7 8M31 16.5l2.2-2.8M31 16.5l-3-2" stroke="#ef4444" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M16 31.5c-4-1-6.5-4.2-7-8M9 23.5l-2.2 2.8M9 23.5l3 2" stroke="#ef4444" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function MatchesIcon() {
  return (
    <svg viewBox="0 0 40 40" fill="none" className="h-7 w-7 sm:h-9 sm:w-9" aria-hidden="true">
      <circle cx="26.5" cy="25.5" r="7.5" stroke="#22c55e" strokeWidth="1.8" />
      <polygon points="26.5,21.5 29.8,23.9 28.5,27.8 24.5,27.8 23.2,23.9" stroke="#22c55e" strokeWidth="1.2" fill="none" />
      <path
        d="M11 8l8 5.5-2.8 4.2 5.2 4.5-2.2 3.2L8.5 17.5 11 8Z"
        stroke="#22c55e"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path d="M12.5 22l-2.5 3.5M15.8 24.5l-2.5 3.5M19 26.8l-2 2.8" stroke="#22c55e" strokeWidth="1.7" strokeLinecap="round" />
    </svg>
  );
}

export function Header({ onOpenMenu, onOpenSearch, readProgress }: HeaderProps) {
  const [activePopover, setActivePopover] = useState<ActivePopover>(null);
  const [archiveDate, setArchiveDate] = useState('2020-07-02');
  const headerRef = useRef<HTMLElement>(null);
  const subBarRef = useRef<HTMLDivElement>(null);
  const trendBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      const target = event.target as Node;
      const insideHeader = headerRef.current?.contains(target);
      const insideSubBar = subBarRef.current?.contains(target);
      const insideTrendBar = trendBarRef.current?.contains(target);
      if (!insideHeader && !insideSubBar && !insideTrendBar) {
        setActivePopover(null);
      }
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setActivePopover(null);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const togglePopover = (key: ActivePopover) => {
    setActivePopover((prev) => (prev === key ? null : key));
  };

  return (
    <>
      {/* Main Authentic Masrawy Header (Matches official screenshot) */}
      <header ref={headerRef} className="sticky top-0 z-40 bg-[#1a1a1a] text-white shadow-md no-print">
        {/* Top Row: Solid Red Menu Square | Centered Masrawy Logo | Search Icon + بحث */}
        <div className="mx-auto flex h-[62px] sm:h-[70px] max-w-[1280px] items-center justify-between">
          {/* Right Zone (RTL start): Iconic Full-Height Red Hamburger Block */}
          <button
            type="button"
            onClick={onOpenMenu}
            aria-label="فتح القائمة الرئيسية"
            className="flex h-full w-[64px] sm:w-[74px] shrink-0 items-center justify-center bg-[#e03322] text-white hover:bg-[#c82919] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white"
          >
            <Menu className="h-7 w-7 stroke-[2.6]" />
          </button>

          {/* Center Zone: Authentic Masrawy Emblem + Wordmark */}
          <div className="flex flex-1 items-center justify-center px-3">
            <a
              href="https://www.masrawy.com#Nav-logo"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="الرئيسية - مصراوي"
              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#e03322] rounded-sm"
            >
              <MasrawyLogo size="responsive" />
            </a>
          </div>

          {/* Left Zone (RTL end): Stacked Search Icon + بحث */}
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="بحث في مصراوي"
            className="flex h-full w-[64px] sm:w-[74px] shrink-0 flex-col items-center justify-center gap-0.5 text-neutral-300 hover:bg-white/10 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#e03322]"
          >
            <Search className="h-5 w-5 sm:h-[22px] sm:w-[22px] stroke-[2]" />
            <span className="text-[11px] font-medium leading-none">بحث</span>
          </button>
        </div>

        {/* Reading Progress Bar */}
        <div className="h-[2px] w-full bg-white/10">
          <div
            className="h-full bg-[#e03322] transition-transform duration-150 origin-right"
            style={{ transform: `scaleX(${Math.min(1, Math.max(0, readProgress))})` }}
          />
        </div>
      </header>

      {/* Iconic Second Dark Row: 4 Colored Service Icons (scrolls under header for optimal mobile viewport space) */}
      <div ref={subBarRef} className="bg-[#1a1a1a] border-t border-white/5 text-neutral-200 no-print">
        <div className="mx-auto grid max-w-[1280px] grid-cols-4 gap-0.5 px-1 sm:px-6 py-2.5 sm:py-3.5 text-center">
          {/* 1. اعرف برجك */}
          <a
            href="https://www.masrawy.com/horoscope#Nav-horoscope"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center justify-center gap-1 py-1 px-0.5 hover:text-white transition-colors"
          >
            <span className="transition-transform duration-150 group-hover:-translate-y-0.5">
              <HoroscopeIcon />
            </span>
            <span className="text-[11px] sm:text-[14px] font-medium leading-tight text-neutral-300 group-hover:text-white whitespace-nowrap">
              اعرف برجك
            </span>
          </a>

          {/* 2. سعر الذهب */}
          <div className="relative flex justify-center">
            <button
              type="button"
              onClick={() => togglePopover('gold')}
              aria-expanded={activePopover === 'gold'}
              className="group flex w-full flex-col items-center justify-center gap-1 py-1 px-0.5 hover:text-white transition-colors"
            >
              <span className="transition-transform duration-150 group-hover:-translate-y-0.5">
                <GoldBarsIcon />
              </span>
              <span className="text-[11px] sm:text-[14px] font-medium leading-tight text-neutral-300 group-hover:text-white whitespace-nowrap">
                سعر الذهب
              </span>
            </button>

            {activePopover === 'gold' && (
              <div className="fixed inset-x-4 top-[134px] sm:inset-auto sm:top-full sm:right-1/2 sm:translate-x-1/2 z-50 sm:mt-2 sm:w-60 border border-[#e5e5e5] bg-white p-4 text-right text-[#1d1d1d] shadow-xl">
                <p className="text-xs text-[#666666] mb-1">سعر جرام الذهب عيار 21</p>
                <p className="font-display text-3xl font-extrabold text-[#1d1d1d] tabular-nums mb-3">
                  5580 <span className="text-sm font-semibold text-[#666666]">جنيه</span>
                </p>
                <a
                  href="https://www.masrawy.com/Gold#Nav-Gold"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setActivePopover(null)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#e03322] hover:underline"
                >
                  <span>جميع أسعار الذهب في مصراوي</span>
                  <ChevronLeft className="h-3.5 w-3.5" />
                </a>
              </div>
            )}
          </div>

          {/* 3. سعر الدولار */}
          <div className="relative flex justify-center">
            <button
              type="button"
              onClick={() => togglePopover('currency')}
              aria-expanded={activePopover === 'currency'}
              className="group flex w-full flex-col items-center justify-center gap-1 py-1 px-0.5 hover:text-white transition-colors"
            >
              <span className="transition-transform duration-150 group-hover:-translate-y-0.5">
                <CurrencyExchangeIcon />
              </span>
              <span className="text-[11px] sm:text-[14px] font-medium leading-tight text-neutral-300 group-hover:text-white whitespace-nowrap">
                سعر الدولار
              </span>
            </button>

            {activePopover === 'currency' && (
              <div className="fixed inset-x-4 top-[134px] sm:inset-auto sm:top-full sm:left-1/2 sm:-translate-x-1/2 z-50 sm:mt-2 sm:w-64 border border-[#e5e5e5] bg-white p-4 text-right text-[#1d1d1d] shadow-xl">
                <p className="text-xs text-[#666666] mb-1">سعر صرف الدولار مقابل الجنيه المصري</p>
                <p className="font-display text-3xl font-extrabold text-[#1d1d1d] tabular-nums mb-3">
                  53.93 <span className="text-sm font-semibold text-[#666666]">جنيه</span>
                </p>
                <a
                  href="https://www.masrawy.com/currency#Nav-Currency"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setActivePopover(null)}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#e03322] hover:underline"
                >
                  <span>جميع أسعار العملات في مصراوي</span>
                  <ChevronLeft className="h-3.5 w-3.5" />
                </a>
              </div>
            )}
          </div>

          {/* 4. مواعيد المباريات */}
          <a
            href="https://www.masrawy.com/sports/matches#Nav-matchcenter"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center justify-center gap-1 py-1 px-0.5 hover:text-white transition-colors"
          >
            <span className="transition-transform duration-150 group-hover:-translate-y-0.5">
              <MatchesIcon />
            </span>
            <span className="text-[11px] sm:text-[14px] font-medium leading-tight tracking-tight text-neutral-300 group-hover:text-white whitespace-nowrap">
              مواعيد المباريات
            </span>
          </a>
        </div>
      </div>

      {/* Clean White Utility & Trending Keywords Strip */}
      <div ref={trendBarRef} className="border-b border-[#e2e2e2] bg-white text-[#1d1d1d] no-print">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-4 sm:px-6 h-10">
          <div className="flex items-center gap-3 overflow-x-auto no-scrollbar min-w-0">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#e03322] whitespace-nowrap shrink-0">
              <Flame className="h-3.5 w-3.5" />
              أكثر الكلمات انتشاراً:
            </span>
            <div className="flex items-center gap-3 text-xs font-medium text-[#333333]">
              {TRENDING_KEYWORDS.map((kw, idx) => (
                <span key={kw.label} className="inline-flex items-center gap-3 shrink-0">
                  <a
                    href={kw.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-[#e03322] transition-colors whitespace-nowrap shrink-0"
                  >
                    {kw.label}
                  </a>
                  {idx < TRENDING_KEYWORDS.length - 1 && (
                    <span aria-hidden="true" className="text-[#d4d4d4]">
                      ·
                    </span>
                  )}
                </span>
              ))}
            </div>
          </div>

          <div className="hidden lg:flex items-center gap-4 text-xs text-[#555555] shrink-0">
            <div className="relative">
              <button
                type="button"
                onClick={() => togglePopover('prayer')}
                className="hover:text-[#e03322] font-medium whitespace-nowrap transition-colors"
              >
                مواقيت الصلاة
              </button>
              {activePopover === 'prayer' && (
                <div className="absolute left-0 top-full z-50 mt-2 w-60 border border-[#e5e5e5] bg-white p-4 text-right text-[#1d1d1d] shadow-xl">
                  <div className="flex items-center justify-between border-b border-[#efefef] pb-2 mb-2.5">
                    <p className="font-display text-sm font-bold">مواقيت الصلاة</p>
                    <span className="text-xs text-[#666666]">القاهرة</span>
                  </div>
                  <dl className="space-y-1.5 text-xs mb-3">
                    {CAIRO_PRAYER_TIMES.map((item) => (
                      <div key={item.name} className="flex items-center justify-between py-0.5">
                        <dt className="text-[#444444] font-medium">{item.name}</dt>
                        <dd className="font-semibold tabular-nums text-[#1d1d1d]">{item.time}</dd>
                      </div>
                    ))}
                  </dl>
                  <a
                    href="https://www.masrawy.com/islameyat/prayer-times#Nav-PrayerTimes"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setActivePopover(null)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#e03322] hover:underline"
                  >
                    <span>المزيد</span>
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </div>

            <span aria-hidden="true" className="text-[#d4d4d4]">
              |
            </span>

            <div className="relative">
              <button
                type="button"
                onClick={() => togglePopover('archive')}
                className="hover:text-[#e03322] font-medium whitespace-nowrap transition-colors"
              >
                أرشيف مصراوي
              </button>
              {activePopover === 'archive' && (
                <div className="absolute left-0 top-full z-50 mt-2 w-60 border border-[#e5e5e5] bg-white p-4 text-right text-[#1d1d1d] shadow-xl">
                  <p className="font-display text-sm font-bold mb-2">أرشيف مصراوي</p>
                  <input
                    type="date"
                    value={archiveDate}
                    max="2026-12-29"
                    onChange={(e) => setArchiveDate(e.target.value)}
                    className="w-full border border-[#d4d4d4] px-2.5 py-1.5 text-sm text-[#1d1d1d] mb-3 focus:border-[#e03322] focus:outline-none"
                  />
                  <a
                    href={`https://www.masrawy.com/Today?date=${archiveDate}#Nav-Today`}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setActivePopover(null)}
                    className="flex w-full items-center justify-center gap-1 bg-[#e03322] px-3 py-2 text-xs font-semibold text-white hover:bg-[#c02819] transition-colors"
                  >
                    <span>عرض أرشيف اليوم</span>
                    <ChevronLeft className="h-3.5 w-3.5" />
                  </a>
                </div>
              )}
            </div>

            <span aria-hidden="true" className="text-[#d4d4d4]">
              |
            </span>

            <a
              href="https://www.masrawy.com/weather#nav-weather"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#e03322] font-medium whitespace-nowrap tabular-nums transition-colors"
            >
              القاهرة 20°
            </a>
          </div>
        </div>
      </div>
    </>
  );
}

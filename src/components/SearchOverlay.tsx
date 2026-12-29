import { FormEvent, useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpLeft, Search, X } from 'lucide-react';
import { MORE_MASRAWY_NEWS, MOST_READ_NEWS, TRENDING_KEYWORDS } from '../data/masrawyData';

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
}

export function SearchOverlay({ open, onClose }: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setTimeout(() => inputRef.current?.focus(), 40);
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
    }
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [open, onClose]);

  const localMatches = useMemo(() => {
    const trimmed = query.trim();
    if (!trimmed) return [];
    const pool = [...MOST_READ_NEWS, ...MORE_MASRAWY_NEWS];
    const seen = new Set<string>();
    return pool
      .filter((item) => {
        if (seen.has(item.title)) return false;
        seen.add(item.title);
        return item.title.includes(trimmed) || item.category.includes(trimmed);
      })
      .slice(0, 6);
  }, [query]);

  if (!open) return null;

  const masrawySearchUrl = `https://www.masrawy.com/search?q=${encodeURIComponent(query.trim())}`;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;
    const link = document.createElement('a');
    link.href = masrawySearchUrl;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.click();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col bg-[#1d1d1d]/97 text-white no-print"
      role="dialog"
      aria-modal="true"
      aria-label="بحث في موقع مصراوي"
    >
      <div className="mx-auto flex w-full max-w-[900px] justify-end px-4 pt-6 sm:px-6">
        <button
          type="button"
          onClick={onClose}
          aria-label="إغلاق البحث"
          className="flex h-11 w-11 items-center justify-center text-neutral-300 hover:bg-white/10 hover:text-white transition-colors"
        >
          <X className="h-6 w-6" />
        </button>
      </div>

      <div className="mx-auto w-full max-w-[820px] px-4 pt-8 sm:px-6">
        <form onSubmit={handleSubmit} className="relative border-b-2 border-white/30 pb-3 focus-within:border-[#e03322]">
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث في أخبار مصراوي..."
            className="w-full bg-transparent pl-14 pr-2 font-display text-2xl sm:text-4xl font-bold text-white placeholder:text-neutral-500 focus:outline-none"
          />
          <button
            type="submit"
            aria-label="تنفيذ البحث"
            className="absolute left-0 top-1 flex h-11 w-11 items-center justify-center bg-[#e03322] text-white hover:bg-[#c02819] transition-colors"
          >
            <Search className="h-5 w-5" />
          </button>
        </form>

        {query.trim() && (
          <div className="mt-6 space-y-3">
            <div className="flex items-center justify-between border-b border-white/10 pb-2 text-xs text-neutral-400">
              <span>نتائج مطابقة من الصفحة الحالية</span>
              <a
                href={masrawySearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#ff6b5c] hover:underline"
              >
                <span>ابحث عن «{query.trim()}» في مصراوي</span>
                <ArrowUpLeft className="h-3.5 w-3.5" />
              </a>
            </div>

            {localMatches.length > 0 ? (
              <ul className="divide-y divide-white/10">
                {localMatches.map((item) => (
                  <li key={item.id}>
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between gap-4 py-3 hover:text-[#ff6b5c] transition-colors"
                    >
                      <div>
                        <span className="text-[11px] text-neutral-400">{item.category}</span>
                        <p className="text-sm font-semibold">{item.title}</p>
                      </div>
                      <ArrowUpLeft className="h-4 w-4 shrink-0 opacity-60" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="py-4 text-sm text-neutral-400">
                لم يتم العثور على نتائج مطابقة محلياً — اضغط على الرابط أعلاه للبحث مباشرة في أرشيف مصراوي.
              </p>
            )}
          </div>
        )}

        <div className="mt-10">
          <p className="text-xs font-semibold text-neutral-400 mb-4">أكثر الكلمات انتشاراً</p>
          <div className="flex flex-wrap gap-x-5 gap-y-3">
            {TRENDING_KEYWORDS.map((kw) => (
              <a
                key={kw.label}
                href={kw.url}
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-white/15 pb-1 text-sm font-medium text-neutral-200 hover:border-[#e03322] hover:text-white transition-colors"
              >
                {kw.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

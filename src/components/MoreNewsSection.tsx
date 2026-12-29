import { useMemo, useState } from 'react';
import { ChevronLeft, Play } from 'lucide-react';
import { MASRAWY_TV_VIDEOS, MORE_MASRAWY_NEWS, NewsItem } from '../data/masrawyData';
import { SafeImage } from './SafeImage';

type FilterKey = 'all' | NewsItem['categoryKey'];

const CATEGORY_TABS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'الكل' },
  { key: 'news', label: 'أخبار' },
  { key: 'sports', label: 'رياضة' },
  { key: 'economy', label: 'اقتصاد' },
  { key: 'arts', label: 'فنون' },
  { key: 'lifestyle', label: 'لايف ستايل' },
  { key: 'autos', label: 'سيارات' },
  { key: 'islameyat', label: 'إسلاميات' },
];

const CATEGORY_COLOR: Record<NewsItem['categoryKey'], string> = {
  news: 'text-[#e03322]',
  sports: 'text-[#0d8a4b]',
  economy: 'text-[#1e40af]',
  arts: 'text-[#9c27b0]',
  lifestyle: 'text-[#be185d]',
  autos: 'text-[#b45309]',
  islameyat: 'text-[#0f766e]',
};

export function MoreNewsSection() {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');

  const filteredNews = useMemo(() => {
    if (activeFilter === 'all') return MORE_MASRAWY_NEWS.slice(0, 8);
    return MORE_MASRAWY_NEWS.filter((item) => item.categoryKey === activeFilter);
  }, [activeFilter]);

  return (
    <div className="space-y-8 mt-8 no-print">
      {/* Masrawy TV Dark Strip */}
      <section className="bg-[#1a1a1a] text-white p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/15 pb-3.5 mb-5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center bg-[#e03322]">
              <Play className="h-3.5 w-3.5 fill-current text-white" />
            </span>
            <h2 className="font-display text-xl font-extrabold">مصراوي TV</h2>
          </div>
          <a
            href="https://www.masrawy.com/media#hp-media"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-neutral-300 hover:text-white transition-colors"
          >
            <span>جميع الفيديوهات</span>
            <ChevronLeft className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {MASRAWY_TV_VIDEOS.map((video) => (
            <a
              key={video.id}
              href={video.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              <div className="relative">
                <SafeImage
                  src={video.image}
                  alt={video.title}
                  aspectClass="aspect-video"
                  className="transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent flex items-center justify-center">
                  <span className="flex h-11 w-11 items-center justify-center bg-[#e03322]/95 text-white transition-transform group-hover:scale-110">
                    <Play className="h-5 w-5 fill-current" />
                  </span>
                </div>
              </div>
              <h3 className="mt-3 font-display text-[15px] font-bold leading-[1.45] text-neutral-100 group-hover:text-[#ff6b5c] transition-colors">
                {video.title}
              </h3>
              <span className="mt-1 block text-xs text-neutral-400">{video.timeAgo}</span>
            </a>
          ))}
        </div>
      </section>

      {/* Filterable News Grid */}
      <section className="bg-white border border-[#e5e5e5] p-5 sm:p-7">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border-b border-[#e5e5e5] pb-4 mb-6">
          <h2 className="font-display text-xl font-extrabold text-[#141414]">المزيد من أخبار مصراوي</h2>

          <div
            className="flex items-center gap-1 overflow-x-auto no-scrollbar"
            role="tablist"
            aria-label="تصفية الأخبار حسب القسم"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = activeFilter === tab.key;
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.key)}
                  className={`px-3 py-1.5 text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'bg-[#e03322] text-white'
                      : 'text-[#555555] hover:bg-[#f2f2f2] hover:text-[#1d1d1d]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filteredNews.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              <SafeImage
                src={item.image}
                alt={item.title}
                aspectClass="aspect-[4/3]"
                className="transition-transform duration-300 group-hover:scale-[1.03]"
              />
              <div className="mt-2.5 flex items-center gap-2 text-[11px]">
                <span className={`font-bold ${CATEGORY_COLOR[item.categoryKey]}`}>{item.category}</span>
                {item.timeAgo && (
                  <>
                    <span className="text-[#c8c8c8]" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-[#666666]">{item.timeAgo}</span>
                  </>
                )}
              </div>
              <h3 className="mt-1 font-display text-[14.5px] font-bold leading-[1.45] text-[#1d1d1d] group-hover:text-[#e03322] transition-colors">
                {item.title}
              </h3>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, MessageCircle } from 'lucide-react';
import {
  CROSS_MEDIA_FILES,
  ENTRY_POINTS,
  MOST_READ_NEWS,
  OPINION_ARTICLES,
} from '../data/masrawyData';
import { SafeImage } from './SafeImage';

export function Sidebar() {
  const [slideIndex, setSlideIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % ENTRY_POINTS.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const currentEntry = ENTRY_POINTS[slideIndex];

  return (
    <aside className="space-y-6 no-print">
      {/* Most Read Widget */}
      <section className="bg-white border border-[#e5e5e5] p-5">
        <div className="flex items-center justify-between border-b-2 border-[#e03322] pb-2.5 mb-4">
          <h2 className="font-display text-lg font-extrabold text-[#141414]">الأكثر قراءة في مصراوي</h2>
          <a
            href="https://www.masrawy.com/topread/#Nav-topread"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-[#666666] hover:text-[#e03322] transition-colors"
          >
            الكل
          </a>
        </div>

        <ol className="divide-y divide-[#f0f0f0]">
          {MOST_READ_NEWS.map((item, idx) => (
            <li key={item.id} className="py-3 first:pt-0 last:pb-0">
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-start gap-3"
              >
                <span className="font-display text-2xl font-extrabold leading-none text-[#e03322] tabular-nums w-5 shrink-0 text-center">
                  {idx + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <span className="block text-[11px] font-bold text-[#666666] mb-0.5">{item.category}</span>
                  <h3 className="font-display text-[13.5px] font-bold leading-[1.45] text-[#1d1d1d] group-hover:text-[#e03322] transition-colors">
                    {item.title}
                  </h3>
                </div>
                <div className="w-[82px] shrink-0">
                  <SafeImage
                    src={item.image}
                    alt={item.title}
                    aspectClass="aspect-[16/10]"
                    className="transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              </a>
            </li>
          ))}
        </ol>
      </section>

      {/* Event Entry Point Carousel (جديد مصراوي) */}
      <section className="bg-white border border-[#e5e5e5] p-5">
        <div className="flex items-center justify-between mb-3.5">
          <h2 className="font-display text-base font-extrabold text-[#141414]">جديد مصراوي</h2>
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setSlideIndex((prev) => (prev - 1 + ENTRY_POINTS.length) % ENTRY_POINTS.length)}
              aria-label="السابق"
              className="flex h-7 w-7 items-center justify-center border border-[#e2e2e2] text-[#333333] hover:bg-[#1d1d1d] hover:text-white transition-colors"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setSlideIndex((prev) => (prev + 1) % ENTRY_POINTS.length)}
              aria-label="التالي"
              className="flex h-7 w-7 items-center justify-center border border-[#e2e2e2] text-[#333333] hover:bg-[#1d1d1d] hover:text-white transition-colors"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
          </div>
        </div>

        <a
          href={currentEntry.url}
          target="_blank"
          rel="noopener noreferrer"
          className={`block bg-gradient-to-br ${currentEntry.accent} p-5 text-white transition-opacity hover:opacity-95`}
        >
          <span className="text-[11px] font-semibold text-white/80 block mb-1.5">{currentEntry.badgeText}</span>
          <h3 className="font-display text-lg font-extrabold leading-snug mb-2">{currentEntry.title}</h3>
          <p className="text-xs text-white/90 leading-relaxed mb-3">{currentEntry.subtitle}</p>
          <span className="inline-flex items-center gap-1 text-xs font-bold underline underline-offset-4">
            <span>تصفح الآن</span>
            <ChevronLeft className="h-3.5 w-3.5" />
          </span>
        </a>

        <div className="mt-3 flex items-center justify-center gap-1.5">
          {ENTRY_POINTS.map((ep, idx) => (
            <button
              key={ep.id}
              type="button"
              aria-label={`عرض ${ep.title}`}
              onClick={() => setSlideIndex(idx)}
              className={`h-1.5 transition-all ${idx === slideIndex ? 'w-5 bg-[#e03322]' : 'w-1.5 bg-[#d4d4d4]'}`}
            />
          ))}
        </div>
      </section>

      {/* WhatsApp Channel Promo */}
      <a
        href="https://whatsapp.com/channel/0029VZzt2zeJENxtNArv1E1h#HP"
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-4 bg-[#128c7e] p-5 text-white hover:bg-[#0f766a] transition-colors"
      >
        <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-white/15">
          <MessageCircle className="h-6 w-6" />
        </div>
        <div>
          <h3 className="font-display text-base font-extrabold leading-tight">قناة مصراوي على واتساب</h3>
          <p className="mt-1 text-xs text-white/90">اشترك لتصلك أهم الأخبار العاجلة أولاً بأول</p>
        </div>
      </a>

      {/* Opinion Articles (مقالات مصراوي) */}
      <section className="bg-white border border-[#e5e5e5] p-5">
        <div className="flex items-center justify-between border-b border-[#e5e5e5] pb-2.5 mb-4">
          <h2 className="font-display text-lg font-extrabold text-[#141414]">
            <a
              href="https://www.masrawy.com/news/news_essays/section/211/%D9%85%D9%82%D8%A7%D9%84%D8%A7%D8%AA-%D9%85%D8%B5%D8%B1%D8%A7%D9%88%D9%8A#HP-Opinions"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#e03322] transition-colors"
            >
              مقالات مصراوي
            </a>
          </h2>
          <a
            href="https://www.masrawy.com/news/news_essays/section/211/%D9%85%D9%82%D8%A7%D9%84%D8%A7%D8%AA-%D9%85%D8%B5%D8%B1%D8%A7%D9%88%D9%8A#HP-Opinions"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-[#e03322] hover:underline"
          >
            المزيد
          </a>
        </div>

        <ul className="divide-y divide-[#f0f0f0]">
          {OPINION_ARTICLES.map((item) => (
            <li key={item.id} className="py-3 first:pt-0 last:pb-0">
              <a
                href={item.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <h3 className="font-display text-[14px] font-bold leading-[1.45] text-[#1d1d1d] group-hover:text-[#e03322] transition-colors">
                  {item.title}
                </h3>
              </a>
              <div className="mt-1.5 flex items-center gap-2 text-xs text-[#666666]">
                {item.author && item.authorUrl && (
                  <a
                    href={item.authorUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[#333333] hover:text-[#e03322] transition-colors"
                  >
                    {item.author}
                  </a>
                )}
                <span aria-hidden="true">·</span>
                <span>{item.timeAgo}</span>
              </div>
            </li>
          ))}
        </ul>
      </section>

      {/* Cross Media Interactive Files */}
      <section className="bg-white border border-[#e5e5e5] p-5 sticky top-28">
        <div className="flex items-center justify-between border-b border-[#e5e5e5] pb-2.5 mb-4">
          <h2 className="font-display text-lg font-extrabold text-[#141414]">ملفات تفاعلية</h2>
          <a
            href="https://www.masrawy.com/tag/767505/%D9%85%D9%84%D9%81%D8%A7%D8%AA%20Cross%20Media#HP-CrossMedia"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-semibold text-[#e03322] hover:underline"
          >
            المزيد
          </a>
        </div>

        <ul className="divide-y divide-[#f0f0f0]">
          {CROSS_MEDIA_FILES.map((file) => (
            <li key={file.id} className="py-3 first:pt-0 last:pb-0">
              <a
                href={file.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group block"
              >
                <span className="block text-[11px] font-bold text-[#e03322] mb-1">{file.type}</span>
                <h3 className="font-display text-[13.5px] font-bold leading-[1.45] text-[#1d1d1d] group-hover:text-[#e03322] transition-colors">
                  {file.title}
                </h3>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
}

import { FormEvent, useEffect, useState } from 'react';
import {
  Bookmark,
  Check,
  ChevronDown,
  ChevronLeft,
  ChevronUp,
  Copy,
  List,
  Play,
  Printer,
  Share2,
  Trash2,
} from 'lucide-react';
import { MAIN_ARTICLE, RELATED_ARTICLES } from '../data/masrawyData';
import { SafeImage } from './SafeImage';
import { SocialIcon } from './SocialIcons';

interface ReaderComment {
  id: string;
  name: string;
  text: string;
  createdAt: string;
}

const BOOKMARK_KEY = 'masrawy_article_bookmarked_ibrahim';
const COMMENTS_KEY = 'masrawy_article_comments_ibrahim';

export function ArticleContent() {
  const [fontScale, setFontScale] = useState<0 | 1 | 2>(1);
  const [copied, setCopied] = useState(false);
  const [bookmarked, setBookmarked] = useState(false);
  const [tocOpen, setTocOpen] = useState(false);
  const [comments, setComments] = useState<ReaderComment[]>([]);
  const [commentName, setCommentName] = useState('');
  const [commentText, setCommentText] = useState('');

  useEffect(() => {
    try {
      setBookmarked(localStorage.getItem(BOOKMARK_KEY) === 'true');
      const saved = localStorage.getItem(COMMENTS_KEY);
      if (saved) setComments(JSON.parse(saved));
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const currentUrl = typeof window !== 'undefined' ? window.location.href : 'https://www.masrawy.com/';
  const shareText = MAIN_ARTICLE.title;

  const fontSizeClasses = [
    'text-[16px] leading-[1.9]',
    'text-[18px] leading-[1.95]',
    'text-[20px] leading-[2.0]',
  ][fontScale];

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(currentUrl);
    } catch {
      // Fallback: no alert
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 2200);
  };

  const handleToggleBookmark = () => {
    const next = !bookmarked;
    setBookmarked(next);
    try {
      localStorage.setItem(BOOKMARK_KEY, String(next));
    } catch {
      // Ignore storage access errors
    }
  };

  const handleAddComment = (e: FormEvent) => {
    e.preventDefault();
    const cleanText = commentText.trim();
    if (!cleanText) return;
    const newComment: ReaderComment = {
      id: `${Date.now()}`,
      name: commentName.trim() || 'قارئ مصراوي',
      text: cleanText,
      createdAt: 'الآن',
    };
    const next = [newComment, ...comments];
    setComments(next);
    setCommentName('');
    setCommentText('');
    try {
      localStorage.setItem(COMMENTS_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage access errors
    }
  };

  const handleDeleteComment = (id: string) => {
    const next = comments.filter((c) => c.id !== id);
    setComments(next);
    try {
      localStorage.setItem(COMMENTS_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage access errors
    }
  };

  return (
    <article id="article-top" className="bg-white border border-[#e5e5e5] p-5 sm:p-8 lg:p-10">
      {/* Breadcrumb */}
      <nav aria-label="مسار التصفح" className="mb-4 flex flex-wrap items-center gap-1.5 text-xs font-medium text-[#666666]">
        <a
          href="https://www.masrawy.com"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[#e03322] transition-colors"
        >
          الرئيسية
        </a>
        <ChevronLeft className="h-3.5 w-3.5 text-[#a3a3a3]" />
        <a
          href={MAIN_ARTICLE.sectionUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-[#e03322] transition-colors"
        >
          {MAIN_ARTICLE.section}
        </a>
        <ChevronLeft className="h-3.5 w-3.5 text-[#a3a3a3]" />
        <a
          href={MAIN_ARTICLE.subSectionUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#1d1d1d] font-semibold hover:text-[#e03322] transition-colors"
        >
          {MAIN_ARTICLE.subSection}
        </a>
      </nav>

      {/* Main Headline */}
      <h1 className="font-display text-[26px] sm:text-[32px] lg:text-[36px] font-extrabold leading-[1.35] text-[#141414] [text-wrap:balance]">
        {MAIN_ARTICLE.title}
      </h1>

      {/* Clean Unboxed Metadata Bar */}
      <div className="mt-4 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-[13px] text-[#5c5c5c] border-b border-[#ebebeb] pb-4">
        <a
          href={MAIN_ARTICLE.sectionUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="font-bold text-[#e03322] hover:underline"
        >
          {MAIN_ARTICLE.section}
        </a>
        <span aria-hidden="true" className="text-[#c8c8c8]">
          ·
        </span>
        <time dateTime="2020-07-02T20:45">
          {MAIN_ARTICLE.publishDate} · {MAIN_ARTICLE.publishTime}
        </time>
        <span aria-hidden="true" className="text-[#c8c8c8]">
          ·
        </span>
        <span>{MAIN_ARTICLE.readTime}</span>
        <span aria-hidden="true" className="text-[#c8c8c8]">
          ·
        </span>
        <span>إعداد: {MAIN_ARTICLE.deskCredit}</span>
      </div>

      {/* Share & Reading Tools Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 py-3.5 border-b border-[#ebebeb] mb-6 no-print">
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#555555] ml-1">
            <Share2 className="h-3.5 w-3.5" />
            مشاركة:
          </span>
          <a
            href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(currentUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="مشاركة عبر فيسبوك"
            className="flex h-8 w-8 items-center justify-center bg-[#f3f3f3] text-[#1877f2] hover:bg-[#1877f2] hover:text-white transition-colors"
          >
            <SocialIcon iconKey="facebook" className="h-4 w-4" />
          </a>
          <a
            href={`https://x.com/intent/tweet?text=${encodeURIComponent(shareText)}&url=${encodeURIComponent(currentUrl)}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="مشاركة عبر إكس"
            className="flex h-8 w-8 items-center justify-center bg-[#f3f3f3] text-[#141414] hover:bg-[#141414] hover:text-white transition-colors"
          >
            <SocialIcon iconKey="x" className="h-3.5 w-3.5" />
          </a>
          <a
            href={`https://wa.me/?text=${encodeURIComponent(`${shareText}\n${currentUrl}`)}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="مشاركة عبر واتساب"
            className="flex h-8 w-8 items-center justify-center bg-[#f3f3f3] text-[#16a34a] hover:bg-[#16a34a] hover:text-white transition-colors"
          >
            <SocialIcon iconKey="whatsapp" className="h-4 w-4" />
          </a>
          <a
            href={`https://t.me/share/url?url=${encodeURIComponent(currentUrl)}&text=${encodeURIComponent(shareText)}`}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="مشاركة عبر تليجرام"
            className="flex h-8 w-8 items-center justify-center bg-[#f3f3f3] text-[#0284c7] hover:bg-[#0284c7] hover:text-white transition-colors"
          >
            <SocialIcon iconKey="telegram" className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setFontScale((prev) => (prev > 0 ? ((prev - 1) as 0 | 1 | 2) : prev))}
            disabled={fontScale === 0}
            aria-label="تصغير حجم الخط"
            className="h-8 px-2.5 text-xs font-bold border border-[#e2e2e2] text-[#333333] hover:bg-[#f5f5f5] disabled:opacity-40 transition-colors"
          >
            أ-
          </button>
          <button
            type="button"
            onClick={() => setFontScale((prev) => (prev < 2 ? ((prev + 1) as 0 | 1 | 2) : prev))}
            disabled={fontScale === 2}
            aria-label="تكبير حجم الخط"
            className="h-8 px-2.5 text-xs font-bold border border-[#e2e2e2] text-[#333333] hover:bg-[#f5f5f5] disabled:opacity-40 transition-colors"
          >
            أ+
          </button>
          <button
            type="button"
            onClick={handleCopyLink}
            aria-label="نسخ رابط الخبر"
            className="inline-flex h-8 items-center gap-1.5 border border-[#e2e2e2] px-2.5 text-xs font-medium text-[#333333] hover:bg-[#f5f5f5] transition-colors whitespace-nowrap"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-600" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? 'تم النسخ' : 'نسخ'}</span>
          </button>
          <button
            type="button"
            onClick={handleToggleBookmark}
            aria-pressed={bookmarked}
            aria-label={bookmarked ? 'إزالة من المحفوظات' : 'حفظ الخبر'}
            className={`inline-flex h-8 items-center gap-1.5 border px-2.5 text-xs font-medium transition-colors whitespace-nowrap ${
              bookmarked
                ? 'border-[#e03322] bg-[#e03322] text-white'
                : 'border-[#e2e2e2] text-[#333333] hover:bg-[#f5f5f5]'
            }`}
          >
            <Bookmark className="h-3.5 w-3.5" fill={bookmarked ? 'currentColor' : 'none'} />
            <span className="hidden sm:inline">{bookmarked ? 'محفوظ' : 'حفظ'}</span>
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            aria-label="طباعة الخبر"
            className="hidden sm:inline-flex h-8 items-center justify-center border border-[#e2e2e2] px-2.5 text-[#333333] hover:bg-[#f5f5f5] transition-colors"
          >
            <Printer className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Hero Photo */}
      <figure className="mb-7">
        <SafeImage
          src={MAIN_ARTICLE.heroImage}
          alt={MAIN_ARTICLE.heroAlt}
          aspectClass="aspect-[4/3]"
          className="object-top"
          loading="eager"
        />
        <figcaption className="mt-2.5 text-xs text-[#666666] leading-relaxed">
          {MAIN_ARTICLE.heroCaption}
        </figcaption>
      </figure>

      {/* Optional Collapsible Table of Contents */}
      <div className="mb-7 border border-[#e8e8e8] bg-[#fafafa] no-print">
        <button
          type="button"
          onClick={() => setTocOpen((o) => !o)}
          aria-expanded={tocOpen}
          className="flex w-full items-center justify-between px-4 py-3 text-right text-sm font-bold text-[#1d1d1d] hover:bg-[#f2f2f2] transition-colors"
        >
          <span className="inline-flex items-center gap-2">
            <List className="h-4 w-4 text-[#e03322]" />
            <span>محاور التقرير ({MAIN_ARTICLE.sections.length})</span>
          </span>
          {tocOpen ? <ChevronUp className="h-4 w-4 text-[#666666]" /> : <ChevronDown className="h-4 w-4 text-[#666666]" />}
        </button>

        {tocOpen && (
          <ol className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 border-t border-[#e8e8e8] px-4 py-3.5 text-xs font-medium text-[#333333]">
            {MAIN_ARTICLE.sections.map((section, idx) => (
              <li key={section.id}>
                <a
                  href={`#${section.id}`}
                  onClick={() => setTocOpen(false)}
                  className="inline-flex items-baseline gap-2 hover:text-[#e03322] transition-colors"
                >
                  <span className="font-bold text-[#e03322] tabular-nums">{String(idx + 1).padStart(2, '0')}.</span>
                  <span>{section.heading}</span>
                </a>
              </li>
            ))}
          </ol>
        )}
      </div>

      {/* Article Body */}
      <div className={`space-y-5 text-[#222222] ${fontSizeClasses}`}>
        {MAIN_ARTICLE.introParagraphs.map((paragraph, idx) => (
          <p key={`intro-${idx}`} className={idx === 0 ? 'font-semibold text-[#141414]' : ''}>
            {paragraph}
          </p>
        ))}

        {MAIN_ARTICLE.sections.map((section) => (
          <section key={section.id} id={section.id} className="scroll-mt-28 pt-5">
            <h2 className="font-display text-[21px] sm:text-[24px] font-extrabold text-[#141414] leading-[1.4] mb-3.5 pb-2 border-b border-[#efefef]">
              {section.heading}
            </h2>

            <div className="space-y-4">
              {section.paragraphs.map((paragraph, pIdx) => (
                <p key={`${section.id}-p-${pIdx}`}>{paragraph}</p>
              ))}
            </div>

            {section.pullQuote && (
              <blockquote className="my-7 border-y border-[#e2e2e2] py-5 px-2 text-center font-display text-[19px] sm:text-[21px] font-bold leading-[1.6] text-[#1d1d1d]">
                {section.pullQuote}
              </blockquote>
            )}

            {section.image && (
              <figure className="my-7">
                <SafeImage src={section.image.src} alt={section.image.alt} aspectClass="aspect-[16/9]" />
                <figcaption className="mt-2 text-xs text-[#666666] leading-relaxed">
                  {section.image.caption}
                </figcaption>
              </figure>
            )}
          </section>
        ))}
      </div>

      {/* Article Tags */}
      <div className="mt-9 pt-5 border-t border-[#e5e5e5] flex flex-wrap items-center gap-x-3 gap-y-2 text-xs">
        <span className="font-bold text-[#1d1d1d]">الوسوم:</span>
        {MAIN_ARTICLE.tags.map((tag, idx) => (
          <span key={tag.label} className="inline-flex items-center gap-3">
            <a
              href={tag.url}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-[#555555] hover:text-[#e03322] hover:underline transition-colors"
            >
              {tag.label}
            </a>
            {idx < MAIN_ARTICLE.tags.length - 1 && (
              <span aria-hidden="true" className="text-[#cccccc]">
                ·
              </span>
            )}
          </span>
        ))}
      </div>

      {/* Related Articles */}
      <section className="mt-10 pt-7 border-t-2 border-[#1d1d1d] no-print">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display text-xl font-extrabold text-[#141414]">اقرأ أيضاً</h2>
          <a
            href="https://www.masrawy.com/channel/news"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#e03322] hover:underline"
          >
            <span>المزيد من الأخبار</span>
            <ChevronLeft className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          {RELATED_ARTICLES.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group block border-b border-[#ececec] pb-4"
            >
              <div className="relative">
                <SafeImage
                  src={item.image}
                  alt={item.title}
                  aspectClass="aspect-[16/9]"
                  className="transition-transform duration-300 group-hover:scale-[1.03]"
                />
                {item.isVideo && (
                  <span
                    aria-label="فيديو"
                    className="absolute bottom-2 right-2 flex h-8 w-8 items-center justify-center bg-[#e03322] text-white"
                  >
                    <Play className="h-3.5 w-3.5 fill-current" />
                  </span>
                )}
              </div>
              <div className="mt-2.5 flex items-center gap-2 text-[11px] text-[#666666]">
                <span className="font-bold text-[#e03322]">{item.category}</span>
                {item.timeAgo && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>{item.timeAgo}</span>
                  </>
                )}
              </div>
              <h3 className="mt-1 font-display text-[15px] font-bold leading-[1.45] text-[#1d1d1d] group-hover:text-[#e03322] transition-colors">
                {item.title}
              </h3>
            </a>
          ))}
        </div>
      </section>

      {/* Reader Comments (localStorage persisted, zero fake seeded comments) */}
      <section className="mt-10 pt-7 border-t border-[#e5e5e5] no-print">
        <h2 className="font-display text-lg font-extrabold text-[#141414] mb-4">
          تعليقات القراء ({comments.length})
        </h2>

        <form onSubmit={handleAddComment} className="space-y-3 mb-6">
          <input
            type="text"
            value={commentName}
            onChange={(e) => setCommentName(e.target.value)}
            placeholder="الاسم (اختياري)"
            className="w-full sm:w-72 border border-[#d9d9d9] px-3 py-2 text-sm text-[#1d1d1d] focus:border-[#e03322] focus:outline-none"
          />
          <textarea
            rows={3}
            value={commentText}
            onChange={(e) => setCommentText(e.target.value)}
            placeholder="أضف تعليقك على الخبر..."
            className="w-full border border-[#d9d9d9] px-3 py-2.5 text-sm text-[#1d1d1d] focus:border-[#e03322] focus:outline-none resize-none"
            required
          />
          <button
            type="submit"
            className="bg-[#1d1d1d] px-5 py-2 text-xs font-bold text-white hover:bg-[#e03322] transition-colors"
          >
            إرسال التعليق
          </button>
        </form>

        {comments.length === 0 ? (
          <p className="text-xs text-[#737373] border-t border-[#efefef] pt-4">
            كن أول من يشارك برأيه حول هذا التقرير التكنولوجي.
          </p>
        ) : (
          <ul className="divide-y divide-[#efefef] border-t border-[#efefef]">
            {comments.map((comment) => (
              <li key={comment.id} className="py-4">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <div className="flex items-center gap-2 text-xs">
                    <span className="font-bold text-[#1d1d1d]">{comment.name}</span>
                    <span className="text-[#a3a3a3]">·</span>
                    <span className="text-[#737373]">{comment.createdAt}</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => handleDeleteComment(comment.id)}
                    aria-label="حذف التعليق"
                    className="text-[#888888] hover:text-[#e03322] transition-colors"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
                <p className="text-sm text-[#333333] leading-relaxed">{comment.text}</p>
              </li>
            ))}
          </ul>
        )}
      </section>
    </article>
  );
}

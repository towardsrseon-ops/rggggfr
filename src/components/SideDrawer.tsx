import { useEffect, useState } from 'react';
import { ChevronDown, ChevronLeft, X } from 'lucide-react';
import { NAV_SECTIONS, OFFICIAL_SOCIAL_LINKS } from '../data/masrawyData';
import { MasrawyLogo } from './MasrawyLogo';
import { SocialIcon } from './SocialIcons';

interface SideDrawerProps {
  open: boolean;
  onClose: () => void;
}

export function SideDrawer({ open, onClose }: SideDrawerProps) {
  const [expandedIndex, setExpandedIndex] = useState<number | null>(3);

  useEffect(() => {
    if (!open) return;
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

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex no-print" role="dialog" aria-modal="true" aria-label="قائمة أقسام مصراوي">
      {/* Backdrop */}
      <button
        type="button"
        onClick={onClose}
        aria-label="إغلاق القائمة"
        className="fixed inset-0 bg-black/60 backdrop-blur-[1px] transition-opacity"
      />

      {/* Drawer Panel (RTL Start: right side) */}
      <div className="relative z-10 flex h-full w-full max-w-[320px] flex-col bg-[#1d1d1d] text-white shadow-2xl">
        <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
          <a href="https://www.masrawy.com#Nav-logo" target="_blank" rel="noopener noreferrer">
            <MasrawyLogo />
          </a>
          <button
            type="button"
            onClick={onClose}
            aria-label="إغلاق القائمة"
            className="flex h-9 w-9 items-center justify-center text-neutral-300 hover:bg-white/10 hover:text-white transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Mobile quick services summary */}
        <div className="grid grid-cols-3 gap-px bg-white/10 border-b border-white/10 text-center text-xs lg:hidden">
          <a
            href="https://www.masrawy.com/weather#nav-weather"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#232323] py-2.5 hover:bg-[#2d2d2d] tabular-nums"
          >
            <span className="block text-neutral-400">الطقس</span>
            <span className="font-bold">20°</span>
          </a>
          <a
            href="https://www.masrawy.com/currency#nav-Currency"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#232323] py-2.5 hover:bg-[#2d2d2d] tabular-nums"
          >
            <span className="block text-neutral-400">الدولار</span>
            <span className="font-bold">53.93</span>
          </a>
          <a
            href="https://www.masrawy.com/gold#nav-gold"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-[#232323] py-2.5 hover:bg-[#2d2d2d] tabular-nums"
          >
            <span className="block text-neutral-400">الذهب 21</span>
            <span className="font-bold">5580</span>
          </a>
        </div>

        <div className="flex-1 overflow-y-auto px-3 py-3">
          <ul className="divide-y divide-white/10">
            {NAV_SECTIONS.map((sec, idx) => {
              const hasChildren = Boolean(sec.children && sec.children.length > 0);
              const isExpanded = expandedIndex === idx;
              return (
                <li key={sec.label}>
                  {hasChildren ? (
                    <div>
                      <button
                        type="button"
                        onClick={() => setExpandedIndex(isExpanded ? null : idx)}
                        aria-expanded={isExpanded}
                        className="flex w-full items-center justify-between px-2 py-3 text-right text-sm font-semibold text-neutral-100 hover:text-[#e03322] transition-colors"
                      >
                        <span>{sec.label}</span>
                        <ChevronDown
                          className={`h-4 w-4 text-neutral-400 transition-transform duration-150 ${
                            isExpanded ? 'rotate-180 text-[#e03322]' : ''
                          }`}
                        />
                      </button>
                      {isExpanded && (
                        <ul className="mb-2 space-y-0.5 bg-white/5 pr-3 py-1.5">
                          {sec.children?.map((child) => (
                            <li key={child.label}>
                              <a
                                href={child.url}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex items-center justify-between px-2 py-2 text-xs text-neutral-300 hover:text-white hover:bg-white/5 transition-colors"
                              >
                                <span>{child.label}</span>
                                <ChevronLeft className="h-3 w-3 opacity-60" />
                              </a>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  ) : (
                    <a
                      href={sec.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between px-2 py-3 text-sm font-semibold text-neutral-100 hover:text-[#e03322] transition-colors"
                    >
                      <span>{sec.label}</span>
                      <ChevronLeft className="h-4 w-4 text-neutral-500" />
                    </a>
                  )}
                </li>
              );
            })}
          </ul>

          <div className="mt-5 grid grid-cols-2 gap-2 border-t border-white/10 pt-4 px-2 text-xs text-neutral-300">
            <a
              href="https://www.masrawy.com/about-us"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white py-1"
            >
              من نحن
            </a>
            <a
              href="https://www.masrawy.com/contactus"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white py-1"
            >
              اتصل بنا
            </a>
            <a
              href="https://gemini.media/contact#MasrawyH"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white py-1"
            >
              احجز إعلانك
            </a>
            <a
              href="https://www.masrawy.com/policy"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white py-1"
            >
              سياسة الخصوصية
            </a>
          </div>
        </div>

        <div className="border-t border-white/10 bg-[#141414] px-5 py-4">
          <p className="text-xs text-neutral-400 mb-3">تابع مصراوي على</p>
          <div className="flex flex-wrap items-center gap-2">
            {OFFICIAL_SOCIAL_LINKS.slice(0, 7).map((social) => (
              <a
                key={social.key}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.name}
                title={social.name}
                className="flex h-8 w-8 items-center justify-center bg-white/10 text-neutral-200 hover:bg-[#e03322] hover:text-white transition-colors"
              >
                <SocialIcon iconKey={social.key} className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

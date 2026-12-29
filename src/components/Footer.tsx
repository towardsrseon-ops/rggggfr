import { Smartphone } from 'lucide-react';
import { OFFICIAL_SOCIAL_LINKS, SISTER_SITES } from '../data/masrawyData';
import { MasrawyLogo } from './MasrawyLogo';
import { SocialIcon } from './SocialIcons';

export function Footer() {
  return (
    <footer className="mt-12 bg-[#141414] text-neutral-300 border-t-4 border-[#e03322] pb-16 sm:pb-14 no-print">
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 py-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-8 pb-8 border-b border-white/10">
          {/* Brand + Apps + Social */}
          <div className="lg:col-span-5 space-y-5">
            <a href="https://www.masrawy.com#Footer-Logo" target="_blank" rel="noopener noreferrer" className="inline-block">
              <MasrawyLogo />
            </a>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="https://masrawy.com/general/downloadapp"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/20 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/10 transition-colors"
              >
                <Smartphone className="h-4 w-4 text-[#e03322]" />
                <span>تطبيق أندرويد (Google Play)</span>
              </a>
              <a
                href="https://masrawy.com/general/downloadapp"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-white/20 px-3.5 py-2 text-xs font-semibold text-white hover:bg-white/10 transition-colors"
              >
                <Smartphone className="h-4 w-4 text-[#e03322]" />
                <span>تطبيق آيفون (App Store)</span>
              </a>
            </div>

            <div>
              <p className="text-xs text-neutral-400 mb-3">الحسابات الرسمية للصحيفة</p>
              <div className="flex flex-wrap items-center gap-2">
                {OFFICIAL_SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.key}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    className="flex h-9 w-9 items-center justify-center bg-white/10 text-neutral-200 hover:bg-[#e03322] hover:text-white transition-colors"
                  >
                    <SocialIcon iconKey={social.key} className="h-4 w-4" />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold text-white mb-4">روابط سريعة</h3>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs">
              <a href="https://www.masrawy.com/channel/news#footer-masrawy" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                أخبار
              </a>
              <a href="https://www.masrawy.com/news/news-banking/section/847#footer-masrawy" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                أخبار البنوك
              </a>
              <a href="https://www.masrawy.com/news/news_economy/section/206/#footer-masrawy" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                اقتصاد
              </a>
              <a href="https://www.masrawy.com/channel/arts#footer-masrawy" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                فنون
              </a>
              <a href="https://www.masrawy.com/channel/sports#footer-masrawy" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                رياضة
              </a>
              <a href="https://www.masrawy.com/channel/autos#footer-masrawy" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                سيارات
              </a>
              <a href="https://www.masrawy.com/channel/Howa_w_Hya#footer-masrawy" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                لايف ستايل
              </a>
              <a href="https://www.masrawy.com/channel/islameyat#footer-masrawy" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                إسلاميات
              </a>
              <a href="https://www.masrawy.com/channel/technology#footer-masrawy" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                علوم وتكنولوجيا
              </a>
              <a href="https://www.masrawy.com/topread#footer-masrawy" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                الأكثر قراءة
              </a>
            </div>
          </div>

          {/* About */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold text-white mb-4">عن مصراوي</h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a href="https://www.masrawy.com/about-us#footer-masrawy" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  من نحن
                </a>
              </li>
              <li>
                <a href="https://www.masrawy.com/contactus#footer-masrawy" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  اتصل بنا
                </a>
              </li>
              <li>
                <a href="https://gemini.media/contact/#footer-masrawy" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  احجز إعلانك
                </a>
              </li>
              <li>
                <a href="https://www.masrawy.com/policy#footer-masrawy" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                  سياسة الخصوصية
                </a>
              </li>
            </ul>
          </div>

          {/* Sister Sites */}
          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold text-white mb-4">مواقعنا الأخرى</h3>
            <div className="flex items-center gap-3">
              {SISTER_SITES.map((site) => (
                <a
                  key={site.name}
                  href={site.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  title={site.name}
                  className="group flex flex-col items-center gap-1.5 text-[11px] text-neutral-400 hover:text-white transition-colors"
                >
                  <span
                    className={`flex h-12 w-12 items-center justify-center ${site.color} font-display text-sm font-extrabold text-white transition-transform group-hover:scale-105`}
                  >
                    {site.short}
                  </span>
                  <span>{site.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom Copyright */}
        <div className="mt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-neutral-400">
          <p>
            © جميع الحقوق محفوظة لدى شركة{' '}
            <a
              href="https://Gemini.Media/#footer-masrawy"
              target="_blank"
              rel="noopener noreferrer"
              className="text-neutral-200 hover:text-white underline underline-offset-4"
            >
              جيميناي ميديا
            </a>
          </p>
          <p className="text-[11px] text-neutral-500">
            واجهة عرض خبرية متوافقة مع هوية مصراوي وروابطها الرسمية
          </p>
        </div>
      </div>
    </footer>
  );
}

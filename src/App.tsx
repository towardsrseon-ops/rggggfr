import { useEffect, useState } from 'react';
import { ArticleContent } from './components/ArticleContent';
import { BreakingTicker } from './components/BreakingTicker';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { MoreNewsSection } from './components/MoreNewsSection';
import { SearchOverlay } from './components/SearchOverlay';
import { SideDrawer } from './components/SideDrawer';
import { Sidebar } from './components/Sidebar';

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [readProgress, setReadProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadProgress(0);
        return;
      }
      setReadProgress(Math.min(1, Math.max(0, scrollTop / docHeight)));
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#f3f3f3] text-[#1d1d1d] flex flex-col overflow-x-clip">
      <Header
        onOpenMenu={() => setMenuOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        readProgress={readProgress}
      />

      <main className="mx-auto w-full max-w-[1280px] flex-1 px-4 sm:px-6 pt-6 pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8 min-w-0">
            <ArticleContent />
          </div>

          <div className="lg:col-span-4 min-w-0">
            <Sidebar />
          </div>
        </div>

        <MoreNewsSection />
      </main>

      <Footer />
      <BreakingTicker />

      <SideDrawer open={menuOpen} onClose={() => setMenuOpen(false)} />
      <SearchOverlay open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  );
}

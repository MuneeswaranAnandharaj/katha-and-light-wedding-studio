import { useEffect, useState } from 'react';
import { Calendar, Menu, X } from 'lucide-react';
import { NAV_LINKS, STUDIO_CONFIG } from '../data/studioConfig';

export default function Navbar({ onBookClick }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen]);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  const handlePrimaryCta = () => {
    setMobileOpen(false);
    if (onBookClick) {
      onBookClick();
    } else {
      document.getElementById('inquiry')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#E5DDD3]/90 shadow-[0_6px_28px_-18px_rgba(31,28,26,0.18)]'
            : 'bg-[#FAF8F5]/85 backdrop-blur-sm border-b border-[#E5DDD3]/50'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8 lg:px-10">
          {/* Studio Wordmark */}
          <a
            href="#top"
            className="group flex flex-col focus:outline-none"
            aria-label={`${STUDIO_CONFIG.name} Home`}
          >
            <span className="font-serif text-2xl sm:text-[1.7rem] font-medium tracking-[-0.02em] text-[#1F1C1A] leading-none">
              Katha <span className="italic font-normal text-[#B5654D]">&amp;</span> Light
            </span>
            <span className="mt-1 text-[10px] tracking-[0.2em] uppercase text-[#68615B] transition-colors group-hover:text-[#1F1C1A]">
              {STUDIO_CONFIG.tagline}
            </span>
          </a>

          {/* Center Navigation */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 text-[13px] font-medium tracking-[0.08em] uppercase text-[#68615B] transition-colors hover:text-[#1F1C1A] after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#B5654D] after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Right CTA + Mobile Trigger */}
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handlePrimaryCta}
              className="hidden sm:inline-flex items-center gap-2 rounded-sm bg-[#B5654D] px-5 py-2.5 text-xs font-medium tracking-[0.12em] uppercase text-[#FAF8F5] transition-all duration-300 hover:bg-[#9E523B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#B5654D]/50 cursor-pointer"
            >
              <Calendar className="h-3.5 w-3.5" strokeWidth={1.5} />
              <span>Check Wedding Dates</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex lg:hidden items-center justify-center rounded-sm border border-[#E5DDD3] bg-[#FAF8F5] p-2 text-[#1F1C1A] transition-colors hover:border-[#B5654D] hover:text-[#B5654D] cursor-pointer"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="h-5 w-5" strokeWidth={1.5} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer rendered outside header so backdrop-filter does not clip fixed positioning */}
      {mobileOpen && (
        <div className="fixed inset-0 top-[68px] z-50 lg:hidden flex justify-end">
          <div
            className="absolute inset-0 bg-[#161514]/55 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 flex h-full w-full max-w-sm flex-col justify-between bg-[#FAF8F5] border-l border-[#E5DDD3] px-7 py-8 shadow-2xl overflow-y-auto">
            <div className="space-y-6">
              <p className="editorial-eyebrow text-[#68615B]">Explore Studio</p>
              <nav className="flex flex-col space-y-4" aria-label="Mobile navigation">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={handleLinkClick}
                    className="border-b border-[#E5DDD3]/80 pb-3 font-serif text-3xl text-[#1F1C1A] transition-colors hover:text-[#B5654D]"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="space-y-4 pt-6 border-t border-[#E5DDD3]">
              <button
                type="button"
                onClick={handlePrimaryCta}
                className="flex w-full items-center justify-center gap-2 rounded-sm bg-[#B5654D] px-6 py-3.5 text-xs font-medium tracking-[0.14em] uppercase text-[#FAF8F5] transition-colors hover:bg-[#9E523B] cursor-pointer"
              >
                <Calendar className="h-4 w-4" strokeWidth={1.5} />
                <span>Check Wedding Dates</span>
              </button>
              <p className="text-center text-xs text-[#68615B]">
                {STUDIO_CONFIG.neighborhood} · Worldwide Destinations
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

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
            ? 'bg-[#11100F]/94 backdrop-blur-md border-b border-[#2C2723] shadow-[0_12px_36px_-18px_rgba(0,0,0,0.85)]'
            : 'bg-[#11100F]/82 backdrop-blur-sm border-b border-[#2C2723]/60'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-3.5 sm:px-8 lg:px-10">
          {/* Studio Wordmark */}
          <a
            href="#top"
            className="group flex flex-col focus:outline-none"
            aria-label={`${STUDIO_CONFIG.name} Home`}
          >
            <span className="font-serif text-2xl sm:text-[1.7rem] font-medium tracking-[-0.02em] text-[#F5EFE6] leading-none">
              Katha <span className="italic font-normal text-[#C4A46D]">&amp;</span> Light
            </span>
            <span className="mt-1 text-[10px] tracking-[0.2em] uppercase text-[#A99F94] transition-colors group-hover:text-[#F5EFE6]">
              {STUDIO_CONFIG.tagline}
            </span>
          </a>

          {/* Center Navigation */}
          <nav className="hidden lg:flex items-center gap-8" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 text-[13px] font-medium tracking-[0.08em] uppercase text-[#A99F94] transition-colors hover:text-[#F5EFE6] after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#C4A46D] after:transition-all after:duration-300 hover:after:w-full"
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
              className="btn-luxury-primary group hidden sm:inline-flex px-5 py-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C4A46D]/60"
            >
              <Calendar
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:scale-110"
                strokeWidth={1.6}
              />
              <span>Check Wedding Dates</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="btn-icon-luxury inline-flex lg:hidden items-center justify-center rounded-full border border-[#2C2723] bg-[#1E1B18] p-2.5 text-[#F5EFE6] hover:border-[#C4A46D] hover:text-[#C4A46D]"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? (
                <X className="h-5 w-5 transition-transform duration-300 rotate-90" strokeWidth={1.5} />
              ) : (
                <Menu className="h-5 w-5" strokeWidth={1.5} />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 top-[68px] z-50 lg:hidden flex justify-end">
          <div
            className="absolute inset-0 bg-[#0C0B0A]/80 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div className="relative z-10 flex h-full w-full max-w-sm flex-col justify-between bg-[#171513] border-l border-[#2C2723] px-7 py-8 shadow-2xl overflow-y-auto">
            <div className="space-y-6">
              <p className="editorial-eyebrow text-[#C4A46D]">Explore Studio</p>
              <nav className="flex flex-col space-y-4" aria-label="Mobile navigation">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    onClick={handleLinkClick}
                    className="border-b border-[#2C2723] pb-3 font-serif text-3xl text-[#F5EFE6] transition-colors hover:text-[#C4A46D]"
                  >
                    {link.label}
                  </a>
                ))}
              </nav>
            </div>

            <div className="space-y-4 pt-6 border-t border-[#2C2723]">
              <button
                type="button"
                onClick={handlePrimaryCta}
                className="btn-luxury-primary group w-full px-6 py-3.5"
              >
                <Calendar
                  className="h-4 w-4 transition-transform duration-300 group-hover:scale-110"
                  strokeWidth={1.6}
                />
                <span>Check Wedding Dates</span>
              </button>
              <p className="text-center text-xs text-[#A99F94]">
                {STUDIO_CONFIG.neighborhood} · Worldwide Destinations
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

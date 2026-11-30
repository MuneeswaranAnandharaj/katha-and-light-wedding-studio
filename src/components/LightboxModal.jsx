import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, MapPin, X } from 'lucide-react';

export default function LightboxModal({ items, activeIndex, onClose, onNavigate }) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const activeItem = isOpen ? items[activeIndex] : null;
  const [highResReady, setHighResReady] = useState(false);

  useEffect(() => {
    setHighResReady(false);
  }, [activeItem?.id]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onNavigate((activeIndex + 1) % items.length);
      } else if (e.key === 'ArrowLeft') {
        onNavigate((activeIndex - 1 + items.length) % items.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, activeIndex, items.length, onClose, onNavigate]);

  if (!isOpen || !activeItem) return null;

  const formattedIndex = String(activeIndex + 1).padStart(2, '0');
  const formattedTotal = String(items.length).padStart(2, '0');

  return (
    <div
      className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0C0B0A]/96 text-[#F5EFE6] backdrop-blur-md animate-modal-reveal"
      role="dialog"
      aria-modal="true"
      aria-label={`${activeItem.couple} — ${activeItem.ceremony}`}
      onClick={onClose}
    >
      {/* Top Darkroom Bar */}
      <div
        className="flex items-center justify-between px-5 py-4 sm:px-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 text-xs tracking-[0.2em] uppercase text-[#F7F4EF]/75">
          <span className="text-[#C4A46D] font-medium">
            {formattedIndex} / {formattedTotal}
          </span>
          <span className="hidden sm:inline text-[#F7F4EF]/30">|</span>
          <span className="hidden sm:inline">{activeItem.category}</span>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="btn-icon-luxury group inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F7F4EF]/20 bg-[#201E1C] text-[#F7F4EF] hover:border-[#C4A46D] hover:text-[#C4A46D]"
          aria-label="Close lightbox"
        >
          <X className="h-5 w-5 transition-transform duration-300 group-hover:rotate-90" strokeWidth={1.5} />
        </button>
      </div>

      {/* Main Image Frame (instant cached preview + seamless high-res upgrade) */}
      <div
        className="relative flex flex-1 items-center justify-center px-4 sm:px-16 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
          className="btn-icon-luxury group absolute left-3 sm:left-6 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F7F4EF]/20 bg-[#161514]/75 text-[#F7F4EF] hover:border-[#C4A46D] hover:bg-[#B5654D]"
          aria-label="Previous photograph"
        >
          <ChevronLeft className="h-5 w-5 transition-transform duration-300 group-hover:-translate-x-0.5" strokeWidth={1.5} />
        </button>

        <figure className="relative flex max-h-[72vh] max-w-5xl items-center justify-center">
          <img
            key={`${activeItem.id}-preview`}
            src={activeItem.src}
            alt={`${activeItem.couple} — ${activeItem.ceremony} at ${activeItem.venue}`}
            className="max-h-[68vh] w-auto max-w-full rounded-sm object-contain shadow-[0_30px_80px_rgba(0,0,0,0.65)] select-none"
          />
          <img
            key={`${activeItem.id}-full`}
            src={activeItem.lightboxSrc}
            alt={`${activeItem.couple} — ${activeItem.ceremony} at ${activeItem.venue}`}
            onLoad={() => setHighResReady(true)}
            className={`absolute inset-0 m-auto max-h-[68vh] w-auto max-w-full rounded-sm object-contain transition-opacity duration-300 select-none ${
              highResReady ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </figure>

        <button
          type="button"
          onClick={() => onNavigate((activeIndex + 1) % items.length)}
          className="btn-icon-luxury group absolute right-3 sm:right-6 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F7F4EF]/20 bg-[#161514]/75 text-[#F7F4EF] hover:border-[#C4A46D] hover:bg-[#B5654D]"
          aria-label="Next photograph"
        >
          <ChevronRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5" strokeWidth={1.5} />
        </button>
      </div>

      {/* Bottom Story Caption */}
      <div
        className="border-t border-[#F7F4EF]/10 bg-[#161514]/90 px-5 py-5 sm:px-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto flex max-w-5xl flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#F7F4EF]">
                {activeItem.couple}
              </h3>
              <span className="rounded-full border border-[#C4A46D]/45 px-2.5 py-0.5 text-[10px] tracking-[0.14em] uppercase text-[#C4A46D]">
                {activeItem.ceremony}
              </span>
            </div>
            <p className="mt-1 text-sm text-[#F7F4EF]/75">{activeItem.story}</p>
          </div>

          <div className="flex items-center gap-1.5 text-xs text-[#F7F4EF]/65 shrink-0">
            <MapPin className="h-3.5 w-3.5 text-[#B5654D]" strokeWidth={1.5} />
            <span>{activeItem.venue}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

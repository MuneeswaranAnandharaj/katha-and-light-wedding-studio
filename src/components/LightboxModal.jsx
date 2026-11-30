import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, MapPin, X } from 'lucide-react';

export default function LightboxModal({ items, activeIndex, onClose, onNavigate }) {
  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < items.length;
  const activeItem = isOpen ? items[activeIndex] : null;
  const [highResReady, setHighResReady] = useState(false);
  const [dragOffset, setDragOffset] = useState(0);
  const [isDragging, setIsDragging] = useState(false);

  const swipeRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    lockedAxis: null,
  });

  useEffect(() => {
    setHighResReady(false);
    setDragOffset(0);
    setIsDragging(false);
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

  const handlePointerDown = (e) => {
    if (e.button && e.button !== 0) return;
    try {
      e.currentTarget.setPointerCapture?.(e.pointerId);
    } catch {
      // Ignore pointer capture errors on synthetic events
    }
    swipeRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      lockedAxis: null,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e) => {
    if (!swipeRef.current.active) return;
    const dx = e.clientX - swipeRef.current.startX;
    const dy = e.clientY - swipeRef.current.startY;

    if (!swipeRef.current.lockedAxis && (Math.abs(dx) > 6 || Math.abs(dy) > 6)) {
      swipeRef.current.lockedAxis = Math.abs(dx) >= Math.abs(dy) ? 'x' : 'y';
    }

    if (swipeRef.current.lockedAxis === 'x') {
      setDragOffset(dx);
    }
  };

  const handlePointerEnd = () => {
    if (!swipeRef.current.active) return;
    const threshold = 48;
    const finalOffset = dragOffset;

    swipeRef.current.active = false;
    swipeRef.current.lockedAxis = null;
    setIsDragging(false);
    setDragOffset(0);

    if (finalOffset <= -threshold) {
      onNavigate((activeIndex + 1) % items.length);
    } else if (finalOffset >= threshold) {
      onNavigate((activeIndex - 1 + items.length) % items.length);
    }
  };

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
          <span className="text-[#F7F4EF]/30 hidden md:inline">|</span>
          <span className="hidden md:inline text-[10px] text-[#A99F94]">
            Swipe or drag photo
          </span>
        </div>

        <button
          type="button"
          onClick={onClose}
          className="btn-icon-luxury group inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#F7F4EF]/20 bg-[#201E1C] text-[#F7F4EF] hover:border-[#C4A46D] hover:text-[#C4A46D]"
          aria-label="Close lightbox"
        >
          <X
            className="h-5 w-5 transition-transform duration-300 group-hover:rotate-90"
            strokeWidth={1.5}
          />
        </button>
      </div>

      {/* Swipeable Main Image Frame (touch & mouse drag + instant preview + 4K upgrade) */}
      <div
        className="relative flex flex-1 items-center justify-center px-4 sm:px-16 overflow-hidden touch-pan-y select-none"
        onClick={(e) => e.stopPropagation()}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerEnd}
        onPointerCancel={handlePointerEnd}
      >
        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => onNavigate((activeIndex - 1 + items.length) % items.length)}
          className="btn-icon-luxury group absolute left-3 sm:left-6 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F7F4EF]/20 bg-[#161514]/75 text-[#F7F4EF] hover:border-[#C4A46D] hover:bg-[#B5654D]"
          aria-label="Previous photograph"
        >
          <ChevronLeft
            className="h-5 w-5 transition-transform duration-300 group-hover:-translate-x-0.5"
            strokeWidth={1.5}
          />
        </button>

        <figure
          className={`relative flex max-h-[64vh] sm:max-h-[68vh] max-w-5xl items-center justify-center ${
            isDragging
              ? 'transition-none cursor-grabbing'
              : 'transition-transform duration-300 ease-out cursor-grab'
          }`}
          style={{
            transform: `translateX(${dragOffset}px)`,
            opacity: Math.max(0.55, 1 - Math.abs(dragOffset) / 420),
          }}
        >
          <img
            key={`${activeItem.id}-preview`}
            src={activeItem.src}
            alt={`${activeItem.couple} — ${activeItem.ceremony} at ${activeItem.venue}`}
            draggable={false}
            className="max-h-[60vh] sm:max-h-[64vh] w-auto max-w-full rounded-sm object-contain shadow-[0_30px_80px_rgba(0,0,0,0.65)] select-none pointer-events-none"
          />
          <img
            key={`${activeItem.id}-full`}
            src={activeItem.lightboxSrc}
            alt={`${activeItem.couple} — ${activeItem.ceremony} at ${activeItem.venue}`}
            draggable={false}
            onLoad={() => setHighResReady(true)}
            className={`absolute inset-0 m-auto max-h-[60vh] sm:max-h-[64vh] w-auto max-w-full rounded-sm object-contain transition-opacity duration-300 select-none pointer-events-none ${
              highResReady ? 'opacity-100' : 'opacity-0'
            }`}
          />
        </figure>

        <button
          type="button"
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => onNavigate((activeIndex + 1) % items.length)}
          className="btn-icon-luxury group absolute right-3 sm:right-6 z-10 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#F7F4EF]/20 bg-[#161514]/75 text-[#F7F4EF] hover:border-[#C4A46D] hover:bg-[#B5654D]"
          aria-label="Next photograph"
        >
          <ChevronRight
            className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5"
            strokeWidth={1.5}
          />
        </button>
      </div>

      {/* Bottom Story Caption + Swipeable Mini Thumbnail Strip */}
      <div
        className="border-t border-[#F7F4EF]/10 bg-[#161514]/92 px-5 py-4 sm:px-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto max-w-5xl space-y-3">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="font-serif text-xl sm:text-3xl font-normal text-[#F7F4EF]">
                  {activeItem.couple}
                </h3>
                <span className="rounded-full border border-[#C4A46D]/45 px-2.5 py-0.5 text-[10px] tracking-[0.14em] uppercase text-[#C4A46D]">
                  {activeItem.ceremony}
                </span>
              </div>
              <p className="mt-1 text-xs sm:text-sm text-[#F7F4EF]/75 line-clamp-2">
                {activeItem.story}
              </p>
            </div>

            <div className="flex items-center gap-1.5 text-xs text-[#F7F4EF]/65 shrink-0">
              <MapPin className="h-3.5 w-3.5 text-[#B5654D]" strokeWidth={1.5} />
              <span>{activeItem.venue}</span>
            </div>
          </div>

          {/* Mini Thumbnail Filmstrip */}
          <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pt-1">
            {items.map((item, idx) => {
              const isCurrent = idx === activeIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(idx)}
                  aria-label={`View ${item.couple}`}
                  className={`relative h-11 w-11 shrink-0 overflow-hidden rounded-sm border transition-all duration-200 cursor-pointer ${
                    isCurrent
                      ? 'border-[#C4A46D] scale-105 ring-1 ring-[#C4A46D]/60 opacity-100'
                      : 'border-[#2C2723] opacity-50 hover:opacity-85'
                  }`}
                >
                  <img
                    src={item.src}
                    alt={item.couple}
                    className="h-full w-full object-cover"
                    draggable={false}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

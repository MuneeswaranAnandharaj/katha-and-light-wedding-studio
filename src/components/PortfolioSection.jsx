import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Expand,
  Images,
  LayoutGrid,
  MapPin,
} from 'lucide-react';
import { PORTFOLIO_CATEGORIES, PORTFOLIO_ITEMS } from '../data/portfolioData';

function getColumnCount() {
  if (typeof window === 'undefined') return 3;
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 640) return 2;
  return 1;
}

function getDefaultViewMode() {
  if (typeof window === 'undefined') return 'grid';
  return window.innerWidth < 640 ? 'swipe' : 'grid';
}

export default function PortfolioSection({ onSelectPhoto }) {
  const [activeCategory, setActiveCategory] = useState('All Stories');
  const [colCount, setColCount] = useState(getColumnCount);
  const [viewMode, setViewMode] = useState(getDefaultViewMode);
  const [userToggledView, setUserToggledView] = useState(false);
  const [activeSlide, setActiveSlide] = useState(0);
  const [isDraggingTrack, setIsDraggingTrack] = useState(false);

  const trackRef = useRef(null);
  const dragStateRef = useRef({
    active: false,
    startX: 0,
    startScrollLeft: 0,
    didDrag: false,
  });

  useEffect(() => {
    const handleResize = () => {
      const nextCols = getColumnCount();
      setColCount(nextCols);
      if (!userToggledView) {
        setViewMode(window.innerWidth < 640 ? 'swipe' : 'grid');
      }
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [userToggledView]);

  const filteredItems = useMemo(
    () =>
      activeCategory === 'All Stories'
        ? PORTFOLIO_ITEMS
        : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

  useEffect(() => {
    setActiveSlide(0);
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: 0, behavior: 'auto' });
    }
  }, [activeCategory, viewMode]);

  // Distribute cards into the shortest active column so every breakpoint ends evenly with zero gaps
  const balancedColumns = useMemo(() => {
    const cols = Array.from({ length: colCount }, () => []);
    const heights = Array(colCount).fill(0);

    filteredItems.forEach((item) => {
      let shortestIndex = 0;
      for (let i = 1; i < colCount; i += 1) {
        if (heights[i] < heights[shortestIndex]) {
          shortestIndex = i;
        }
      }
      if (cols[shortestIndex].length > 0) {
        heights[shortestIndex] += 0.065;
      }
      cols[shortestIndex].push(item);
      heights[shortestIndex] += item.aspectWeight || 1;
    });

    return cols;
  }, [filteredItems, colCount]);

  const handleOpen = (item) => {
    if (dragStateRef.current.didDrag) {
      dragStateRef.current.didDrag = false;
      return;
    }
    const idx = filteredItems.findIndex((entry) => entry.id === item.id);
    onSelectPhoto(filteredItems, idx >= 0 ? idx : 0);
  };

  const handleViewToggle = (mode) => {
    setUserToggledView(true);
    setViewMode(mode);
  };

  const scrollToSlide = (targetIndex) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(filteredItems.length - 1, targetIndex));
    const child = track.children[clamped];
    if (!child) return;

    const targetLeft = child.offsetLeft - track.offsetLeft;
    track.scrollTo({ left: targetLeft, behavior: 'smooth' });
    setActiveSlide(clamped);
  };

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track || !track.children.length) return;

    if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 12) {
      setActiveSlide(filteredItems.length - 1);
      return;
    }

    let closestIdx = 0;
    let closestDist = Infinity;

    Array.from(track.children).forEach((child, idx) => {
      const childLeft = child.offsetLeft - track.offsetLeft;
      const dist = Math.abs(childLeft - track.scrollLeft);
      if (dist < closestDist) {
        closestDist = dist;
        closestIdx = idx;
      }
    });

    setActiveSlide(closestIdx);
  };

  const handleTrackPointerDown = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    const track = trackRef.current;
    if (!track) return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startScrollLeft: track.scrollLeft,
      didDrag: false,
    };
    setIsDraggingTrack(true);
  };

  const handleTrackPointerMove = (e) => {
    if (!dragStateRef.current.active) return;
    const track = trackRef.current;
    if (!track) return;
    const dx = e.clientX - dragStateRef.current.startX;
    if (Math.abs(dx) > 6) {
      dragStateRef.current.didDrag = true;
    }
    track.scrollLeft = dragStateRef.current.startScrollLeft - dx;
  };

  const handleTrackPointerEnd = () => {
    if (!dragStateRef.current.active) return;
    dragStateRef.current.active = false;
    setIsDraggingTrack(false);
    // Reset click block after current event tick
    setTimeout(() => {
      dragStateRef.current.didDrag = false;
    }, 80);
  };

  const renderCard = (item, forcedAspect) => (
    <article
      key={item.id}
      className="group relative overflow-hidden rounded-sm border border-[#2C2723] bg-[#1E1B18] transition-all duration-300 hover:border-[#C4A46D]/60 hover:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)] cursor-pointer select-none"
      onClick={() => handleOpen(item)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleOpen(item);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`Open photograph: ${item.couple}, ${item.ceremony}`}
    >
      <div className={`relative w-full overflow-hidden ${forcedAspect || item.aspectClass}`}>
        <img
          src={item.src}
          alt={`${item.couple} — ${item.ceremony} in ${item.venue}`}
          loading="lazy"
          draggable={false}
          className={`h-full w-full object-cover ${item.objectPosition || 'object-center'} transition-transform duration-700 ease-out group-hover:scale-105`}
        />

        {/* Subtle Editorial Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0C0B0A]/92 via-[#0C0B0A]/25 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-95" />

        {/* Top Right Expand Hint */}
        <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#F5EFE6]/30 bg-[#11100F]/65 text-[#F5EFE6] opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
          <Expand className="h-4 w-4" strokeWidth={1.5} />
        </div>

        {/* Bottom Overlay Caption */}
        <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-[#F5EFE6]">
          <span className="inline-block rounded-full border border-[#C4A46D]/60 bg-[#11100F]/65 px-2.5 py-0.5 text-[10px] font-medium tracking-[0.14em] uppercase text-[#C4A46D] backdrop-blur-xs">
            {item.ceremony}
          </span>
          <h3 className="mt-2 font-serif text-2xl font-normal text-[#F5EFE6] leading-tight">
            {item.couple}
          </h3>
          <div className="mt-1 flex items-center gap-1.5 text-xs text-[#F5EFE6]/78">
            <MapPin className="h-3 w-3 text-[#D07D62]" strokeWidth={1.6} />
            <span>{item.venue}</span>
          </div>
        </div>
      </div>
    </article>
  );

  return (
    <section
      id="stories"
      className="bg-[#171513] py-16 sm:py-20 lg:py-24 border-t border-[#2C2723]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Heading + Filter Bar + Swipe/Grid Toggle */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="editorial-eyebrow text-[#C4A46D]">Curated Wedding Stories</p>
            <h2 className="mt-3 font-editorial text-3xl sm:text-4xl lg:text-[2.85rem] font-normal text-[#F5EFE6]">
              Moments held gently in <span className="italic text-[#D07D62]">natural light</span>
            </h2>
          </div>

          <div className="flex flex-col gap-3 sm:items-end">
            {/* View Mode Toggle: Swipe Carousel vs Balanced Masonry Grid */}
            <div className="inline-flex w-fit items-center gap-1 rounded-full border border-[#2C2723] bg-[#11100F] p-1">
              <button
                type="button"
                onClick={() => handleViewToggle('swipe')}
                aria-pressed={viewMode === 'swipe'}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-medium tracking-[0.1em] uppercase transition-all duration-200 cursor-pointer ${
                  viewMode === 'swipe'
                    ? 'bg-[#B5654D] text-[#FAF8F5] shadow-[0_6px_16px_-6px_rgba(181,101,77,0.7)]'
                    : 'text-[#A99F94] hover:text-[#F5EFE6]'
                }`}
              >
                <Images className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>Swipe</span>
              </button>
              <button
                type="button"
                onClick={() => handleViewToggle('grid')}
                aria-pressed={viewMode === 'grid'}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-[11px] font-medium tracking-[0.1em] uppercase transition-all duration-200 cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[#B5654D] text-[#FAF8F5] shadow-[0_6px_16px_-6px_rgba(181,101,77,0.7)]'
                    : 'text-[#A99F94] hover:text-[#F5EFE6]'
                }`}
              >
                <LayoutGrid className="h-3.5 w-3.5" strokeWidth={1.5} />
                <span>Grid</span>
              </button>
            </div>

            {/* State-Driven Category Filter Tabs */}
            <div
              className="flex flex-wrap gap-2"
              role="tablist"
              aria-label="Filter wedding stories by ceremony"
            >
              {PORTFOLIO_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`btn-pill-luxury rounded-full border px-4 py-2 text-xs font-medium tracking-[0.08em] ${
                      isActive
                        ? 'border-[#C4A46D] bg-[#C4A46D] text-[#11100F] font-semibold shadow-[0_10px_24px_-10px_rgba(196,164,109,0.65)]'
                        : 'border-[#2C2723] bg-[#1E1B18] text-[#A99F94] hover:border-[#C4A46D]/70 hover:text-[#F5EFE6]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Swipeable Horizontal Editorial Carousel OR Balanced Masonry Columns */}
        {viewMode === 'swipe' ? (
          <div className="mt-10">
            {/* Swipe Controls Bar */}
            <div className="mb-4 flex items-center justify-between gap-3 text-xs text-[#A99F94]">
              <div className="flex items-center gap-2.5 tracking-[0.14em] uppercase min-w-0">
                <span className="font-medium text-[#C4A46D] whitespace-nowrap shrink-0">
                  {String(activeSlide + 1).padStart(2, '0')} /{' '}
                  {String(filteredItems.length).padStart(2, '0')}
                </span>
                <span className="text-[#2C2723] shrink-0">|</span>
                <span className="hidden sm:inline truncate">
                  Swipe or drag stories · Tap to view 4K
                </span>
                <span className="sm:hidden whitespace-nowrap truncate">
                  Swipe · Tap for 4K
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollToSlide(activeSlide - 1)}
                  disabled={activeSlide === 0}
                  aria-label="Previous gallery story"
                  className="btn-icon-luxury inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#2C2723] bg-[#1E1B18] text-[#F5EFE6] hover:border-[#C4A46D] hover:text-[#C4A46D] disabled:opacity-35 disabled:pointer-events-none"
                >
                  <ChevronLeft className="h-4 w-4" strokeWidth={1.6} />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSlide(activeSlide + 1)}
                  disabled={activeSlide >= filteredItems.length - 1}
                  aria-label="Next gallery story"
                  className="btn-icon-luxury inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#2C2723] bg-[#1E1B18] text-[#F5EFE6] hover:border-[#C4A46D] hover:text-[#C4A46D] disabled:opacity-35 disabled:pointer-events-none"
                >
                  <ChevronRight className="h-4 w-4" strokeWidth={1.6} />
                </button>
              </div>
            </div>

            {/* Horizontal Swipeable Filmstrip */}
            <div
              ref={trackRef}
              onScroll={handleTrackScroll}
              onPointerDown={handleTrackPointerDown}
              onPointerMove={handleTrackPointerMove}
              onPointerUp={handleTrackPointerEnd}
              onPointerLeave={handleTrackPointerEnd}
              onPointerCancel={handleTrackPointerEnd}
              className={`no-scrollbar flex gap-5 overflow-x-auto pb-2 touch-pan-x ${
                isDraggingTrack
                  ? 'snap-none cursor-grabbing'
                  : 'snap-x snap-mandatory cursor-grab'
              }`}
              role="region"
              aria-label="Swipeable wedding photo gallery"
            >
              {filteredItems.map((item) => (
                <div
                  key={item.id}
                  className="w-[82%] shrink-0 snap-start sm:w-[46%] lg:w-[32%]"
                >
                  {renderCard(item, 'aspect-[4/5]')}
                </div>
              ))}
            </div>

            {/* Interactive Pagination Dots */}
            <div className="mt-5 flex items-center justify-center gap-2">
              {filteredItems.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSlide(idx)}
                  aria-label={`Go to story ${idx + 1}: ${item.couple}`}
                  className={`h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                    idx === activeSlide
                      ? 'w-7 bg-[#C4A46D]'
                      : 'w-2 bg-[#2C2723] hover:bg-[#A99F94]'
                  }`}
                />
              ))}
            </div>
          </div>
        ) : (
          <div
            className={`mt-12 grid gap-6 items-start ${
              colCount === 3
                ? 'grid-cols-3'
                : colCount === 2
                  ? 'grid-cols-2'
                  : 'grid-cols-1'
            }`}
          >
            {balancedColumns.map((columnItems, colIdx) => (
              <div key={colIdx} className="flex flex-col gap-6">
                {columnItems.map((item) => renderCard(item))}
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

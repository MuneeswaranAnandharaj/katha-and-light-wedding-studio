import { useEffect, useMemo, useState } from 'react';
import { Expand, MapPin } from 'lucide-react';
import { PORTFOLIO_CATEGORIES, PORTFOLIO_ITEMS } from '../data/portfolioData';

function getColumnCount() {
  if (typeof window === 'undefined') return 3;
  if (window.innerWidth >= 1024) return 3;
  if (window.innerWidth >= 640) return 2;
  return 1;
}

export default function PortfolioSection({ onSelectPhoto }) {
  const [activeCategory, setActiveCategory] = useState('All Stories');
  const [colCount, setColCount] = useState(getColumnCount);

  useEffect(() => {
    const handleResize = () => setColCount(getColumnCount());
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const filteredItems = useMemo(
    () =>
      activeCategory === 'All Stories'
        ? PORTFOLIO_ITEMS
        : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory),
    [activeCategory]
  );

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
    const idx = filteredItems.findIndex((entry) => entry.id === item.id);
    onSelectPhoto(filteredItems, idx >= 0 ? idx : 0);
  };

  return (
    <section
      id="stories"
      className="bg-[#171513] py-16 sm:py-20 lg:py-24 border-t border-[#2C2723]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Heading + Filter Bar */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="editorial-eyebrow text-[#C4A46D]">Curated Wedding Stories</p>
            <h2 className="mt-3 font-editorial text-3xl sm:text-4xl lg:text-[2.85rem] font-normal text-[#F5EFE6]">
              Moments held gently in <span className="italic text-[#D07D62]">natural light</span>
            </h2>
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

        {/* Balanced Asymmetrical Masonry Columns (1 / 2 / 3 cols) */}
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
              {columnItems.map((item) => (
                <article
                  key={item.id}
                  className="group relative overflow-hidden rounded-sm border border-[#2C2723] bg-[#1E1B18] transition-all duration-300 hover:border-[#C4A46D]/60 hover:shadow-[0_24px_60px_-24px_rgba(0,0,0,0.85)] cursor-pointer"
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
                  <div className={`relative w-full overflow-hidden ${item.aspectClass}`}>
                    <img
                      src={item.src}
                      alt={`${item.couple} — ${item.ceremony} in ${item.venue}`}
                      loading="lazy"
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
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

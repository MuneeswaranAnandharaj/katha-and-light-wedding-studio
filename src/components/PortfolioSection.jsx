import { useState } from 'react';
import { Expand, MapPin } from 'lucide-react';
import { PORTFOLIO_CATEGORIES, PORTFOLIO_ITEMS } from '../data/portfolioData';

export default function PortfolioSection({ onSelectPhoto }) {
  const [activeCategory, setActiveCategory] = useState('All Stories');

  const filteredItems =
    activeCategory === 'All Stories'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  const handleOpen = (item) => {
    const idx = filteredItems.findIndex((entry) => entry.id === item.id);
    onSelectPhoto(filteredItems, idx >= 0 ? idx : 0);
  };

  return (
    <section
      id="stories"
      className="bg-[#FAF8F5] py-16 sm:py-20 lg:py-24 border-t border-[#E5DDD3]/70"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Section Heading + Filter Bar */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="editorial-eyebrow text-[#B5654D]">Curated Wedding Stories</p>
            <h2 className="mt-3 font-editorial text-3xl sm:text-4xl lg:text-[2.85rem] font-normal text-[#1F1C1A]">
              Moments held gently in <span className="italic">natural light</span>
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
                  className={`rounded-full border px-4 py-2 text-xs font-medium tracking-[0.08em] transition-all duration-300 cursor-pointer ${
                    isActive
                      ? 'border-[#1F1C1A] bg-[#1F1C1A] text-[#FAF8F5]'
                      : 'border-[#E5DDD3] bg-[#FAF8F5] text-[#68615B] hover:border-[#B5654D] hover:text-[#1F1C1A]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Asymmetrical Editorial Masonry Grid */}
        <div className="mt-12 columns-1 gap-6 sm:columns-2 lg:columns-3 space-y-6">
          {filteredItems.map((item) => (
            <article
              key={item.id}
              className="group relative break-inside-avoid overflow-hidden rounded-sm border border-[#E5DDD3] bg-[#F4EFE8] cursor-pointer"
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
                <div className="absolute inset-0 bg-gradient-to-t from-[#161514]/88 via-[#161514]/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />

                {/* Top Right Expand Hint */}
                <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-[#F7F4EF]/30 bg-[#161514]/45 text-[#F7F4EF] opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                  <Expand className="h-4 w-4" strokeWidth={1.5} />
                </div>

                {/* Bottom Overlay Caption */}
                <div className="absolute inset-x-0 bottom-0 p-5 sm:p-6 text-[#F7F4EF]">
                  <span className="inline-block rounded-full border border-[#C4A46D]/60 bg-[#161514]/55 px-2.5 py-0.5 text-[10px] font-medium tracking-[0.14em] uppercase text-[#C4A46D] backdrop-blur-xs">
                    {item.ceremony}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-normal text-[#F7F4EF] leading-tight">
                    {item.couple}
                  </h3>
                  <div className="mt-1 flex items-center gap-1.5 text-xs text-[#F7F4EF]/75">
                    <MapPin className="h-3 w-3 text-[#B5654D]" strokeWidth={1.6} />
                    <span>{item.venue}</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

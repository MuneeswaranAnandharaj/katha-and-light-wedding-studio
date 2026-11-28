import { Check, ChevronRight, Sparkles } from 'lucide-react';
import { WEDDING_COLLECTIONS } from '../data/servicesData';

export default function CollectionsSection({ onSelectCollection }) {
  return (
    <section
      id="collections"
      className="bg-[#F4EFE8]/60 py-20 sm:py-24 lg:py-28 border-t border-[#E5DDD3]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="editorial-eyebrow text-[#B5654D]">Wedding Photography Collections</p>
          <h2 className="mt-3 font-editorial text-3xl sm:text-4xl lg:text-[2.85rem] font-normal text-[#1F1C1A]">
            Transparent investment for{' '}
            <span className="italic text-[#B5654D]">timeless heirlooms</span>
          </h2>
          <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#68615B]">
            Thoughtfully structured suites for intimate South Indian rituals, two-day wedding
            weekends, and multi-day destination chronicles.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-7 lg:grid-cols-3 lg:items-stretch">
          {WEDDING_COLLECTIONS.map((pkg) => {
            const isPopular = pkg.popular;
            return (
              <article
                key={pkg.id}
                className={`relative flex flex-col justify-between rounded-sm p-8 sm:p-9 transition-all duration-300 ${
                  isPopular
                    ? 'bg-[#FAF8F5] border-2 border-[#C4A46D] shadow-[0_24px_60px_-28px_rgba(196,164,109,0.45)] lg:-translate-y-2'
                    : 'bg-[#FAF8F5] border border-[#E5DDD3] hover:border-[#C4A46D]/70'
                }`}
              >
                {isPopular && (
                  <div className="absolute -top-3.5 left-8 inline-flex items-center gap-1.5 rounded-full bg-[#C4A46D] px-3.5 py-1 text-[11px] font-semibold tracking-[0.14em] uppercase text-[#161514]">
                    <Sparkles className="h-3 w-3" strokeWidth={1.6} />
                    <span>{pkg.badge}</span>
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#68615B]">
                      {pkg.tier}
                    </span>
                  </div>

                  <h3 className="mt-3 font-serif text-3xl font-medium text-[#1F1C1A]">
                    {pkg.name}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#68615B]">{pkg.subtitle}</p>

                  <div className="mt-6 border-y border-[#E5DDD3] py-5">
                    <span className="block text-[11px] tracking-[0.16em] uppercase text-[#68615B]">
                      Starting at
                    </span>
                    <span className="mt-1 block font-serif text-4xl font-medium text-[#1F1C1A]">
                      {pkg.startingPrice}
                    </span>
                  </div>

                  <ul className="mt-6 space-y-3.5">
                    {pkg.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-3 text-sm text-[#1F1C1A]/90">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            isPopular ? 'text-[#C4A46D]' : 'text-[#B5654D]'
                          }`}
                          strokeWidth={1.75}
                        />
                        <span className="leading-relaxed">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-9">
                  <button
                    type="button"
                    onClick={() => onSelectCollection(pkg)}
                    className={`group flex w-full items-center justify-center gap-2 rounded-sm px-6 py-3.5 text-xs font-medium tracking-[0.13em] uppercase transition-all duration-300 cursor-pointer ${
                      isPopular
                        ? 'bg-[#B5654D] text-[#FAF8F5] hover:bg-[#9E523B]'
                        : 'border border-[#1F1C1A]/25 bg-transparent text-[#1F1C1A] hover:border-[#B5654D] hover:bg-[#B5654D] hover:text-[#FAF8F5]'
                    }`}
                  >
                    <span>{pkg.ctaLabel}</span>
                    <ChevronRight
                      className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                      strokeWidth={1.6}
                    />
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-10 text-center text-sm italic font-serif text-[#68615B] sm:text-base">
          Custom quotes available for multi-city &amp; destination weddings.
        </p>
      </div>
    </section>
  );
}

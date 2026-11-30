import { Film, MapPin, Play } from 'lucide-react';
import { FEATURED_FILM, SECONDARY_FILMS } from '../data/filmsData';

export default function CinemaSection({ onPlayFilm }) {
  return (
    <section
      id="films"
      className="bg-[#0C0B0A] py-20 sm:py-24 lg:py-28 text-[#F5EFE6] border-t border-[#2C2723]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        {/* Darkroom Header */}
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 text-[#C4A46D]">
              <Film className="h-4 w-4" strokeWidth={1.4} />
              <span className="editorial-eyebrow">Wedding Cinema &amp; Teaser Films</span>
            </div>
            <h2 className="mt-3 font-editorial text-3xl sm:text-4xl lg:text-[2.85rem] font-normal text-[#F5EFE6]">
              4K stories cut to live <span className="italic text-[#C4A46D]">vows &amp; music</span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#A99F94]">
            Crafted on full-frame cinema cameras with natural audio capture—the priest&apos;s
            chants, ocean wind, and unguarded speeches woven into timeless short films.
          </p>
        </div>

        {/* Featured 16:9 Widescreen Film Cover Card (stacked below media on mobile/tablet, editorial overlay on desktop lg+) */}
        <div className="mt-12">
          <article
            onClick={() => onPlayFilm(FEATURED_FILM)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onPlayFilm(FEATURED_FILM);
              }
            }}
            role="button"
            tabIndex={0}
            aria-label={`Play featured wedding teaser film: ${FEATURED_FILM.title}`}
            className="group relative overflow-hidden rounded-sm border border-[#2C2723] bg-[#171513] transition-colors duration-300 hover:border-[#C4A46D]/60 cursor-pointer"
          >
            <div className="relative aspect-[16/10] sm:aspect-video w-full overflow-hidden">
              <img
                src={FEATURED_FILM.coverSrc}
                alt={FEATURED_FILM.title}
                className="h-full w-full object-cover object-center transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#0C0B0A]/90 via-[#0C0B0A]/25 to-[#0C0B0A]/30" />

              {/* Top Label */}
              <div className="absolute left-4 top-4 sm:left-6 sm:top-6 lg:left-8 lg:top-8 flex items-center gap-2 rounded-full border border-[#F5EFE6]/20 bg-[#0C0B0A]/75 px-3 py-1 sm:px-3.5 sm:py-1.5 text-[10px] font-medium tracking-[0.16em] uppercase text-[#C4A46D] backdrop-blur-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-[#B5654D]" />
                <span>Featured Film · {FEATURED_FILM.duration}</span>
              </div>

              {/* Dead-Center Play Teaser Button */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative flex flex-col items-center gap-3">
                  <span className="relative flex h-14 w-14 sm:h-16 sm:w-16 lg:h-20 lg:w-20 items-center justify-center">
                    <span className="animate-pulse-ring absolute inset-0 rounded-full border border-[#C4A46D]/70" />
                    <span className="relative flex h-14 w-14 sm:h-16 sm:w-16 lg:h-20 lg:w-20 items-center justify-center rounded-full border border-[#F5EFE6]/50 bg-[#0C0B0A]/65 text-[#F5EFE6] backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-[#C4A46D] group-hover:bg-[#B5654D] group-hover:shadow-[0_0_32px_rgba(196,164,109,0.45)]">
                      <Play
                        className="ml-0.5 h-5 w-5 sm:h-6 sm:w-6 lg:h-7 lg:w-7 fill-current transition-transform duration-300 group-hover:scale-105"
                        strokeWidth={1.4}
                      />
                    </span>
                  </span>
                  <span className="hidden lg:inline-block rounded-full border border-[#F5EFE6]/25 bg-[#0C0B0A]/70 px-4 py-1.5 text-xs font-medium tracking-[0.16em] uppercase text-[#F5EFE6] backdrop-blur-sm transition-all duration-300 group-hover:border-[#C4A46D] group-hover:bg-[#171513] group-hover:text-[#C4A46D]">
                    Play Teaser
                  </span>
                </div>
              </div>
            </div>

            {/* Caption Block: Cleanly stacked below video on mobile/tablet, overlaid cleanly on desktop lg+ */}
            <div className="p-6 sm:p-7 lg:absolute lg:inset-x-0 lg:bottom-0 lg:bg-gradient-to-t lg:from-[#0C0B0A]/95 lg:via-[#0C0B0A]/70 lg:to-transparent lg:p-10 flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 lg:block">
                  <p className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#C4A46D]">
                    {FEATURED_FILM.tag}
                  </p>
                  <span className="inline-flex lg:hidden items-center gap-1 text-xs text-[#A99F94]">
                    <MapPin className="h-3 w-3 text-[#D07D62]" strokeWidth={1.5} />
                    {FEATURED_FILM.location}
                  </span>
                </div>
                <h3 className="mt-2 lg:mt-1 font-serif text-2xl sm:text-3xl lg:text-4xl font-normal text-[#F5EFE6] leading-snug group-hover:text-[#C4A46D] lg:group-hover:text-[#F5EFE6] transition-colors">
                  {FEATURED_FILM.title}
                </h3>
                <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#A99F94] lg:text-[#F5EFE6]/80">
                  {FEATURED_FILM.description}
                </p>
              </div>

              <div className="hidden lg:flex items-center gap-1.5 text-xs text-[#F5EFE6]/80 shrink-0">
                <MapPin className="h-3.5 w-3.5 text-[#D07D62]" strokeWidth={1.5} />
                <span>{FEATURED_FILM.location}</span>
              </div>
            </div>
          </article>
        </div>

        {/* 2 Smaller Wedding Film Cards Below */}
        <div className="mt-7 grid grid-cols-1 gap-7 md:grid-cols-2">
          {SECONDARY_FILMS.map((film) => (
            <article
              key={film.id}
              onClick={() => onPlayFilm(film)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onPlayFilm(film);
                }
              }}
              role="button"
              tabIndex={0}
              aria-label={`Play wedding film: ${film.title}`}
              className="group relative overflow-hidden rounded-sm border border-[#2C2723] bg-[#171513] transition-colors duration-300 hover:border-[#C4A46D]/60 cursor-pointer"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden">
                <img
                  src={film.coverSrc}
                  alt={film.title}
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0C0B0A]/92 via-[#0C0B0A]/25 to-transparent" />

                <div className="absolute right-4 top-4 sm:right-5 sm:top-5 rounded-full border border-[#F5EFE6]/20 bg-[#0C0B0A]/70 px-3 py-1 text-[10px] tracking-[0.16em] uppercase text-[#F5EFE6]/85 backdrop-blur-sm">
                  {film.duration}
                </div>

                {/* Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="flex h-14 w-14 items-center justify-center rounded-full border border-[#F5EFE6]/45 bg-[#0C0B0A]/65 text-[#F5EFE6] backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-[#C4A46D] group-hover:bg-[#B5654D] group-hover:shadow-[0_0_28px_rgba(196,164,109,0.45)]">
                    <Play
                      className="ml-0.5 h-5 w-5 fill-current transition-transform duration-300 group-hover:scale-105"
                      strokeWidth={1.5}
                    />
                  </span>
                </div>
              </div>

              <div className="p-6 sm:p-7">
                <div className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                  <span className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#C4A46D]">
                    {film.tag}
                  </span>
                  <span className="inline-flex items-center gap-1 text-xs text-[#A99F94]">
                    <MapPin className="h-3 w-3 text-[#D07D62]" strokeWidth={1.5} />
                    {film.location}
                  </span>
                </div>
                <h3 className="mt-2 font-serif text-2xl sm:text-[1.7rem] font-normal text-[#F5EFE6] group-hover:text-[#C4A46D] transition-colors">
                  {film.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#A99F94]">
                  {film.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

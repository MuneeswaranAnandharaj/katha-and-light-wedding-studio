import { Calendar, ChevronRight, MapPin } from 'lucide-react';
import { STUDIO_CONFIG } from '../data/studioConfig';

const HERO_IMAGE_URL =
  'https://images.unsplash.com/photo-1599462616558-2b75fd26a283?auto=format&fit=crop&w=1920&q=85';

export default function Hero({ onCheckDates, onExploreStories }) {
  return (
    <section className="relative flex min-h-[90vh] flex-col justify-between overflow-hidden bg-[#0C0B0A] text-[#F5EFE6]">
      {/* Full-Bleed Cinematic Couple Portrait */}
      <div className="absolute inset-0">
        <img
          src={HERO_IMAGE_URL}
          alt="Indian bride and groom portrait in traditional wedding attire"
          className="h-full w-full object-cover object-top origin-top animate-ken-burns"
        />
        {/* Multi-layer Dark Editorial Vignette for Crisp Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#0C0B0A]/92 via-[#0C0B0A]/62 to-[#0C0B0A]/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#11100F] via-transparent to-[#0C0B0A]/45" />
      </div>

      {/* Main Editorial Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-center px-5 pt-16 pb-12 sm:px-8 lg:px-10">
        <div className="max-w-3xl animate-fade-up">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#F5EFE6]/18 bg-[#11100F]/65 px-4 py-1.5 backdrop-blur-sm">
            <MapPin className="h-3.5 w-3.5 text-[#C4A46D]" strokeWidth={1.5} />
            <span className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#F5EFE6]/90">
              {STUDIO_CONFIG.city} &amp; Destination Weddings Worldwide
            </span>
          </div>

          <h1 className="mt-6 editorial-display text-4xl sm:text-6xl lg:text-[4.35rem] font-normal text-[#F5EFE6]">
            Timeless Wedding Stories Told With{' '}
            <span className="italic text-[#C4A46D]">Soul, Light</span> &amp; Unscripted Emotion.
          </h1>

          <p className="mt-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#F5EFE6]/82 font-light">
            Candid wedding photography, 4K cinematic wedding films, and fine-art portraits crafted
            for deeply felt celebrations across {STUDIO_CONFIG.city}, South India, and destination
            venues worldwide.
          </p>

          <div className="mt-9 flex flex-col gap-4 sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={onCheckDates}
              className="btn-luxury-primary group px-8 py-4"
            >
              <Calendar
                className="h-4 w-4 transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6"
                strokeWidth={1.6}
              />
              <span>Check Date Availability</span>
            </button>

            <button
              type="button"
              onClick={onExploreStories}
              className="btn-luxury-secondary group px-8 py-4"
            >
              <span>Explore Wedding Stories</span>
              <ChevronRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                strokeWidth={1.6}
              />
            </button>
          </div>
        </div>
      </div>

      {/* Floating Trust Strip at Bottom */}
      <div className="relative z-10 border-t border-[#2C2723] bg-[#11100F]/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-5 py-3.5 text-center sm:flex-row sm:px-8 lg:px-10 sm:text-left">
          <p className="text-xs sm:text-[13px] font-medium tracking-[0.06em] text-[#F5EFE6]/90">
            <span className="text-[#C4A46D]">4.9 ★</span> Rated by 300+ Couples &bull; Now Booking{' '}
            {STUDIO_CONFIG.bookingYears} Muhurtham Dates
          </p>
          <p className="text-[11px] tracking-[0.16em] uppercase text-[#C4A46D]">
            {STUDIO_CONFIG.name} · {STUDIO_CONFIG.neighborhood}
          </p>
        </div>
      </div>
    </section>
  );
}

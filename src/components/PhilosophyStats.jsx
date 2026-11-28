import { STUDIO_STATS } from '../data/studioConfig';

export default function PhilosophyStats() {
  return (
    <section id="about" className="relative bg-[#FAF8F5] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        {/* Poetic Editorial Philosophy */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="editorial-eyebrow text-[#B5654D]">Our Editorial Philosophy</p>
          <h2 className="mt-4 font-editorial text-3xl sm:text-4xl lg:text-[2.85rem] font-normal text-[#1F1C1A] leading-[1.16]">
            We do not choreograph emotion. We stay invisible until a quiet glance, a mother&apos;s
            blessing, or temple light turns fleeting life into{' '}
            <span className="italic text-[#B5654D]">heirloom memory</span>.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#68615B]">
            Rooted in Chennai and travelling across India and beyond, we trade stiff studio poses
            for unscripted intimacy—documenting your wedding with natural colour science, quiet
            respect for tradition, and cinema-grade storytelling.
          </p>
        </div>

        {/* Minimalist 3-Column Metrics Bar */}
        <div className="mt-16 grid grid-cols-1 divide-y divide-[#E5DDD3] border-y border-[#E5DDD3] md:grid-cols-3 md:divide-x md:divide-y-0">
          {STUDIO_STATS.map((stat) => (
            <div key={stat.label} className="px-6 py-8 text-center md:px-8 md:py-10">
              <div className="font-serif text-4xl sm:text-5xl font-normal tracking-tight text-[#1F1C1A]">
                {stat.value}
              </div>
              <div className="mt-2.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#B5654D]">
                {stat.label}
              </div>
              <p className="mx-auto mt-2 max-w-[26ch] text-sm leading-relaxed text-[#68615B]">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

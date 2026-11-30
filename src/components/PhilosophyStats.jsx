import { STUDIO_STATS } from '../data/studioConfig';

export default function PhilosophyStats() {
  return (
    <section id="about" className="relative overflow-hidden bg-[#11100F] py-20 sm:py-24 lg:py-28">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-80 opacity-40"
        style={{
          background:
            'radial-gradient(ellipse 65% 55% at 50% 0%, rgba(196, 164, 109, 0.12), transparent 70%)',
        }}
        aria-hidden="true"
      />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8 lg:px-10">
        {/* Poetic Editorial Philosophy */}
        <div className="mx-auto max-w-3xl text-center">
          <p className="editorial-eyebrow text-[#C4A46D]">Our Editorial Philosophy</p>
          <h2 className="mt-4 font-editorial text-3xl sm:text-4xl lg:text-[2.85rem] font-normal text-[#F5EFE6] leading-[1.16]">
            We do not choreograph emotion. We stay invisible until a quiet glance, a mother&apos;s
            blessing, or temple light turns fleeting life into{' '}
            <span className="italic text-[#D07D62]">heirloom memory</span>.
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#A99F94]">
            Rooted in Chennai and travelling across India and beyond, we trade stiff studio poses
            for unscripted intimacy—documenting your wedding with natural colour science, quiet
            respect for tradition, and cinema-grade storytelling.
          </p>
        </div>

        {/* Minimalist 3-Column Metrics Bar */}
        <div className="mt-16 grid grid-cols-1 divide-y divide-[#2C2723] border-y border-[#2C2723] md:grid-cols-3 md:divide-x md:divide-y-0">
          {STUDIO_STATS.map((stat) => (
            <div key={stat.label} className="px-6 py-8 text-center md:px-8 md:py-10">
              <div className="font-serif text-4xl sm:text-5xl font-normal tracking-tight text-[#F5EFE6]">
                {stat.value}
              </div>
              <div className="mt-2.5 text-xs font-semibold tracking-[0.16em] uppercase text-[#C4A46D]">
                {stat.label}
              </div>
              <p className="mx-auto mt-2 max-w-[26ch] text-sm leading-relaxed text-[#A99F94]">
                {stat.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

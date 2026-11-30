import { Camera, Film, Heart, Sparkles } from 'lucide-react';
import { SIGNATURE_SERVICES } from '../data/servicesData';

const ICON_MAP = {
  Camera,
  Film,
  Sparkles,
  Heart,
};

export default function ServicesSection() {
  return (
    <section className="bg-[#11100F] py-20 sm:py-24 lg:py-28 border-t border-[#2C2723]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <p className="editorial-eyebrow text-[#C4A46D]">Signature Services &amp; Deliverables</p>
            <h2 className="mt-3 font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] font-normal text-[#F5EFE6]">
              Artistry designed for multi-day Indian celebrations
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#A99F94]">
            From pre-dawn temple muhurthams to candlelit sangeet nights, every deliverable is
            curated in-house by our senior photographers, colourists, and editors.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SIGNATURE_SERVICES.map((service) => {
            const Icon = ICON_MAP[service.icon] || Camera;
            return (
              <article
                key={service.id}
                className="group flex flex-col justify-between rounded-sm border border-[#2C2723] bg-[#1A1715] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#C4A46D]/70 hover:bg-[#211D1A] hover:shadow-[0_24px_50px_-24px_rgba(0,0,0,0.8)]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-medium tracking-[0.16em] uppercase text-[#A99F94]">
                      {service.eyebrow}
                    </span>
                    <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#2C2723] bg-[#11100F] text-[#C4A46D] transition-colors duration-300 group-hover:border-[#B5654D] group-hover:bg-[#B5654D] group-hover:text-[#FAF8F5]">
                      <Icon className="h-4 w-4" strokeWidth={1.4} />
                    </div>
                  </div>

                  <h3 className="mt-6 font-serif text-2xl font-medium text-[#F5EFE6] leading-snug">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#A99F94]">
                    {service.description}
                  </p>
                </div>

                <div className="mt-7 border-t border-[#2C2723] pt-4 text-xs font-medium text-[#F5EFE6]/90">
                  {service.deliverable}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

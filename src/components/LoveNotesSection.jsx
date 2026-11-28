import { Heart, MapPin } from 'lucide-react';
import { COUPLE_LOVE_NOTES } from '../data/socialProofData';

export default function LoveNotesSection() {
  return (
    <section className="bg-[#FAF8F5] py-20 sm:py-24 lg:py-28 border-t border-[#E5DDD3]">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="mx-auto max-w-2xl text-center">
          <p className="editorial-eyebrow text-[#B5654D]">Couple Love Notes</p>
          <h2 className="mt-3 font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] font-normal text-[#1F1C1A]">
            Words from couples who trusted us with their <span className="italic">most sacred day</span>
          </h2>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-3">
          {COUPLE_LOVE_NOTES.map((note) => (
            <article
              key={note.id}
              className="flex flex-col justify-between rounded-sm border border-[#E5DDD3] bg-[#FAF8F5] p-8 transition-colors duration-300 hover:border-[#C4A46D]"
            >
              <div>
                <div className="flex items-center justify-between text-[#C4A46D]">
                  <span className="font-serif text-5xl leading-none select-none">&ldquo;</span>
                  <Heart className="h-4 w-4 text-[#B5654D]" strokeWidth={1.4} />
                </div>
                <p className="mt-2 text-[15px] leading-relaxed text-[#1F1C1A]/90">
                  {note.quote}
                </p>
              </div>

              <div className="mt-8 border-t border-[#E5DDD3] pt-5">
                <h3 className="font-serif text-2xl font-medium text-[#1F1C1A]">{note.couple}</h3>
                <div className="mt-1.5 flex items-start gap-1.5 text-xs text-[#68615B]">
                  <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B5654D]" strokeWidth={1.5} />
                  <span>{note.location}</span>
                </div>
                <p className="mt-2 text-[11px] font-medium tracking-[0.12em] uppercase text-[#C4A46D]">
                  {note.deliveryNote}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

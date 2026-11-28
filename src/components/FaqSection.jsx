import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { WEDDING_FAQS } from '../data/socialProofData';

export default function FaqSection() {
  const [openId, setOpenId] = useState(WEDDING_FAQS[0].id);

  const toggleItem = (id) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="bg-[#FAF8F5] py-20 sm:py-24 lg:py-28 border-t border-[#E5DDD3]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Sticky Header */}
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <p className="editorial-eyebrow text-[#B5654D]">Wedding FAQ</p>
              <h2 className="mt-3 font-editorial text-3xl sm:text-4xl lg:text-[2.75rem] font-normal text-[#1F1C1A]">
                Questions couples ask before <span className="italic">reserving their date</span>
              </h2>
              <p className="mt-4 max-w-md text-sm sm:text-base leading-relaxed text-[#68615B]">
                Planning a multi-event wedding brings dozens of moving parts. Here is how we keep
                your photography and film experience calm, transparent, and effortless.
              </p>
            </div>
          </div>

          {/* Right Expandable Accordion */}
          <div className="lg:col-span-7">
            <div className="divide-y divide-[#E5DDD3] border-y border-[#E5DDD3]">
              {WEDDING_FAQS.map((faq) => {
                const isOpen = openId === faq.id;
                return (
                  <div key={faq.id} className="py-1">
                    <button
                      type="button"
                      onClick={() => toggleItem(faq.id)}
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${faq.id}`}
                      className="flex w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-[#B5654D] cursor-pointer"
                    >
                      <span className="font-serif text-xl sm:text-2xl font-medium text-[#1F1C1A] leading-snug">
                        {faq.question}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[#B5654D] transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        strokeWidth={1.5}
                      />
                    </button>

                    <div
                      id={`faq-panel-${faq.id}`}
                      className={`grid transition-all duration-300 ease-out ${
                        isOpen ? 'grid-rows-[1fr] opacity-100 pb-6' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="pr-8 text-sm sm:text-[15px] leading-relaxed text-[#68615B]">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

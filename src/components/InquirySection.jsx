import { useEffect, useState } from 'react';
import { Calendar, Check, ChevronRight, Mail, MapPin, Phone, Sparkles } from 'lucide-react';
import { STUDIO_CONFIG } from '../data/studioConfig';

const EVENT_OPTIONS = [
  'Pre-Wedding',
  'Haldi/Mehendi',
  'Sangeet/Reception',
  'Muhurtham/Pheras',
];

const GUEST_COUNT_OPTIONS = ['Under 150', '150–400', '400+'];

const INITIAL_FORM = {
  coupleNames: '',
  whatsapp: '',
  email: '',
  weddingDates: '',
  cityVenue: '',
  events: ['Muhurtham/Pheras'],
  guestCount: '150–400',
  plans: '',
};

export default function InquirySection({ preselectedCollection }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  useEffect(() => {
    if (!preselectedCollection) return;
    setSubmittedData(null);
    setForm((prev) => ({
      ...prev,
      events: preselectedCollection.suggestedEvents?.length
        ? preselectedCollection.suggestedEvents
        : prev.events,
      plans: prev.plans.trim()
        ? prev.plans
        : `We are interested in ${preselectedCollection.name} (${preselectedCollection.startingPrice}).`,
    }));
  }, [preselectedCollection]);

  const handleFieldChange = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const toggleEvent = (eventName) => {
    setForm((prev) => {
      const exists = prev.events.includes(eventName);
      const nextEvents = exists
        ? prev.events.filter((item) => item !== eventName)
        : [...prev.events, eventName];
      return { ...prev, events: nextEvents };
    });
    if (errors.events) {
      setErrors((prev) => ({ ...prev, events: undefined }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.coupleNames.trim()) {
      nextErrors.coupleNames = "Please enter the couple's names.";
    }
    const cleanDigits = form.whatsapp.replace(/\D/g, '');
    if (cleanDigits.length < 10) {
      nextErrors.whatsapp = 'Please enter a valid 10-digit WhatsApp number.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.weddingDates.trim()) {
      nextErrors.weddingDates = 'Please share your wedding date(s) or tentative month.';
    }
    if (!form.cityVenue.trim()) {
      nextErrors.cityVenue = 'Please share your wedding city or venue.';
    }
    if (form.events.length === 0) {
      nextErrors.events = 'Select at least one ceremony or session.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setSubmittedData({ ...form });
  };

  const buildWhatsAppUrl = (data) => {
    const lines = [
      `Hello ${STUDIO_CONFIG.name}! We would love to check wedding date availability & custom quote.`,
      '',
      `*Couple:* ${data.coupleNames}`,
      `*Wedding Date(s):* ${data.weddingDates}`,
      `*City / Venue:* ${data.cityVenue}`,
      `*Events Needed:* ${data.events.join(', ')}`,
      `*Estimated Guests:* ${data.guestCount}`,
      `*WhatsApp:* ${data.whatsapp}`,
      `*Email:* ${data.email}`,
      data.plans.trim() ? `*Our Plans:* ${data.plans.trim()}` : '',
    ].filter(Boolean);

    return `https://wa.me/${STUDIO_CONFIG.whatsappDigits}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
  };

  return (
    <section
      id="inquiry"
      className="bg-[#F4EFE8]/75 py-20 sm:py-24 lg:py-28 border-t border-[#E5DDD3]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Studio Trust & Process */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="editorial-eyebrow text-[#B5654D]">Date Availability &amp; Custom Quote</p>
              <h2 className="mt-3 font-editorial text-3xl sm:text-4xl lg:text-[2.85rem] font-normal text-[#1F1C1A]">
                Let&apos;s begin writing <span className="italic text-[#B5654D]">your story</span>
              </h2>
              <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#68615B]">
                We take on a curated calendar of weddings each season across {STUDIO_CONFIG.city}{' '}
                and destination venues worldwide so every couple receives our full creative focus.
              </p>

              {/* Booking Process Steps */}
              <div className="mt-9 space-y-5 border-t border-[#E5DDD3] pt-8">
                <p className="text-xs font-semibold tracking-[0.16em] uppercase text-[#1F1C1A]">
                  What happens next
                </p>
                {[
                  {
                    step: '01',
                    title: 'Muhurtham & Date Verification',
                    desc: 'We confirm crew availability for your dates within 12 hours.',
                  },
                  {
                    step: '02',
                    title: 'Bespoke Quote & Story Call',
                    desc: 'A relaxed 20-minute video or studio chat in Alwarpet over filter coffee.',
                  },
                  {
                    step: '03',
                    title: 'Custom Collection Proposal',
                    desc: 'Receive a tailored photography, 4K film, and heirloom album suite.',
                  },
                ].map((item) => (
                  <div key={item.step} className="flex items-start gap-4">
                    <span className="font-serif text-xl italic text-[#B5654D]">{item.step}</span>
                    <div>
                      <h3 className="text-sm font-semibold text-[#1F1C1A]">{item.title}</h3>
                      <p className="mt-0.5 text-sm text-[#68615B]">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Direct Contact Card */}
            <div className="mt-10 rounded-sm border border-[#E5DDD3] bg-[#FAF8F5] p-6 space-y-3">
              <div className="flex items-center gap-2.5 text-sm text-[#1F1C1A]">
                <MapPin className="h-4 w-4 text-[#B5654D]" strokeWidth={1.5} />
                <span>
                  Studio: {STUDIO_CONFIG.neighborhood} · Travelling Worldwide
                </span>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-[#1F1C1A]">
                <Phone className="h-4 w-4 text-[#B5654D]" strokeWidth={1.5} />
                <a
                  href={`tel:${STUDIO_CONFIG.phoneDisplay.replace(/\s+/g, '')}`}
                  className="hover:text-[#B5654D] transition-colors"
                >
                  {STUDIO_CONFIG.phoneDisplay}
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-sm text-[#1F1C1A]">
                <Mail className="h-4 w-4 text-[#B5654D]" strokeWidth={1.5} />
                <a
                  href={`mailto:${STUDIO_CONFIG.email}`}
                  className="hover:text-[#B5654D] transition-colors"
                >
                  {STUDIO_CONFIG.email}
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Form or Confirmation Card */}
          <div className="lg:col-span-7">
            <div className="rounded-sm border border-[#E5DDD3] bg-[#FAF8F5] p-7 sm:p-10 shadow-[0_24px_60px_-34px_rgba(31,28,26,0.16)]">
              {submittedData ? (
                <div className="animate-fade-up py-4">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#B5654D]/12 text-[#B5654D]">
                    <Check className="h-6 w-6" strokeWidth={1.75} />
                  </div>

                  <p className="mt-6 editorial-eyebrow text-[#B5654D]">
                    Inquiry Ready · {STUDIO_CONFIG.bookingYears} Calendar
                  </p>
                  <h3 className="mt-2 font-serif text-3xl sm:text-4xl font-medium text-[#1F1C1A]">
                    Thank you, {submittedData.coupleNames}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#68615B]">
                    Your wedding brief has been captured. For immediate Muhurtham date confirmation
                    and fastest response from our Chennai studio, send your inquiry directly to our
                    WhatsApp desk with one click below.
                  </p>

                  {/* Summary Snapshot */}
                  <div className="mt-7 rounded-sm border border-[#E5DDD3] bg-[#F4EFE8]/60 p-5 text-sm space-y-2">
                    <div className="flex flex-wrap justify-between gap-2 border-b border-[#E5DDD3]/80 pb-2">
                      <span className="text-[#68615B]">Wedding Date(s)</span>
                      <span className="font-medium text-[#1F1C1A]">
                        {submittedData.weddingDates}
                      </span>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2 border-b border-[#E5DDD3]/80 pb-2">
                      <span className="text-[#68615B]">City / Venue</span>
                      <span className="font-medium text-[#1F1C1A]">{submittedData.cityVenue}</span>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2 border-b border-[#E5DDD3]/80 pb-2">
                      <span className="text-[#68615B]">Events</span>
                      <span className="font-medium text-[#1F1C1A]">
                        {submittedData.events.join(', ')}
                      </span>
                    </div>
                    <div className="flex flex-wrap justify-between gap-2">
                      <span className="text-[#68615B]">Estimated Guests</span>
                      <span className="font-medium text-[#1F1C1A]">
                        {submittedData.guestCount}
                      </span>
                    </div>
                  </div>

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
                    <a
                      href={buildWhatsAppUrl(submittedData)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2.5 rounded-sm bg-[#B5654D] px-7 py-4 text-xs font-medium tracking-[0.13em] uppercase text-[#FAF8F5] transition-colors hover:bg-[#9E523B]"
                    >
                      <Sparkles className="h-4 w-4" strokeWidth={1.6} />
                      <span>Send Inquiry Directly on WhatsApp</span>
                      <ChevronRight className="h-4 w-4" strokeWidth={1.6} />
                    </a>

                    <button
                      type="button"
                      onClick={() => setSubmittedData(null)}
                      className="inline-flex items-center justify-center rounded-sm border border-[#E5DDD3] px-5 py-4 text-xs font-medium tracking-[0.12em] uppercase text-[#68615B] transition-colors hover:border-[#1F1C1A] hover:text-[#1F1C1A] cursor-pointer"
                    >
                      Edit Details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-6">
                  <div className="flex items-center justify-between border-b border-[#E5DDD3] pb-4">
                    <div>
                      <h3 className="font-serif text-2xl sm:text-3xl font-medium text-[#1F1C1A]">
                        Check Date Availability
                      </h3>
                      <p className="mt-1 text-xs text-[#68615B]">
                        Fields marked with * help us prepare an accurate custom quote.
                      </p>
                    </div>
                    <Calendar className="h-5 w-5 text-[#C4A46D] hidden sm:block" strokeWidth={1.4} />
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Couple Names */}
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="coupleNames"
                        className="block text-xs font-medium tracking-[0.12em] uppercase text-[#1F1C1A]"
                      >
                        Couple&apos;s Names *
                      </label>
                      <input
                        id="coupleNames"
                        type="text"
                        value={form.coupleNames}
                        onChange={(e) => handleFieldChange('coupleNames', e.target.value)}
                        placeholder="e.g., Shreya & Vikram"
                        className={`mt-2 w-full rounded-sm border bg-[#FAF8F5] px-4 py-3 text-sm text-[#1F1C1A] placeholder:text-[#68615B]/60 focus:outline-none focus:ring-1 ${
                          errors.coupleNames
                            ? 'border-[#B5654D] focus:ring-[#B5654D]'
                            : 'border-[#E5DDD3] focus:border-[#B5654D] focus:ring-[#B5654D]'
                        }`}
                      />
                      {errors.coupleNames && (
                        <p className="mt-1.5 text-xs text-[#B5654D]">{errors.coupleNames}</p>
                      )}
                    </div>

                    {/* WhatsApp */}
                    <div>
                      <label
                        htmlFor="whatsapp"
                        className="block text-xs font-medium tracking-[0.12em] uppercase text-[#1F1C1A]"
                      >
                        WhatsApp Number *
                      </label>
                      <input
                        id="whatsapp"
                        type="tel"
                        value={form.whatsapp}
                        onChange={(e) => handleFieldChange('whatsapp', e.target.value)}
                        placeholder="+91 98XXX XXXXX"
                        className={`mt-2 w-full rounded-sm border bg-[#FAF8F5] px-4 py-3 text-sm text-[#1F1C1A] placeholder:text-[#68615B]/60 focus:outline-none focus:ring-1 ${
                          errors.whatsapp
                            ? 'border-[#B5654D] focus:ring-[#B5654D]'
                            : 'border-[#E5DDD3] focus:border-[#B5654D] focus:ring-[#B5654D]'
                        }`}
                      />
                      {errors.whatsapp && (
                        <p className="mt-1.5 text-xs text-[#B5654D]">{errors.whatsapp}</p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="email"
                        className="block text-xs font-medium tracking-[0.12em] uppercase text-[#1F1C1A]"
                      >
                        Email Address *
                      </label>
                      <input
                        id="email"
                        type="email"
                        value={form.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        placeholder="you@example.com"
                        className={`mt-2 w-full rounded-sm border bg-[#FAF8F5] px-4 py-3 text-sm text-[#1F1C1A] placeholder:text-[#68615B]/60 focus:outline-none focus:ring-1 ${
                          errors.email
                            ? 'border-[#B5654D] focus:ring-[#B5654D]'
                            : 'border-[#E5DDD3] focus:border-[#B5654D] focus:ring-[#B5654D]'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 text-xs text-[#B5654D]">{errors.email}</p>
                      )}
                    </div>

                    {/* Wedding Dates */}
                    <div>
                      <label
                        htmlFor="weddingDates"
                        className="block text-xs font-medium tracking-[0.12em] uppercase text-[#1F1C1A]"
                      >
                        Wedding Date(s) *
                      </label>
                      <input
                        id="weddingDates"
                        type="text"
                        value={form.weddingDates}
                        onChange={(e) => handleFieldChange('weddingDates', e.target.value)}
                        placeholder="e.g., 14–16 Nov 2026"
                        className={`mt-2 w-full rounded-sm border bg-[#FAF8F5] px-4 py-3 text-sm text-[#1F1C1A] placeholder:text-[#68615B]/60 focus:outline-none focus:ring-1 ${
                          errors.weddingDates
                            ? 'border-[#B5654D] focus:ring-[#B5654D]'
                            : 'border-[#E5DDD3] focus:border-[#B5654D] focus:ring-[#B5654D]'
                        }`}
                      />
                      {errors.weddingDates && (
                        <p className="mt-1.5 text-xs text-[#B5654D]">{errors.weddingDates}</p>
                      )}
                    </div>

                    {/* City / Venue */}
                    <div>
                      <label
                        htmlFor="cityVenue"
                        className="block text-xs font-medium tracking-[0.12em] uppercase text-[#1F1C1A]"
                      >
                        Wedding City / Venue *
                      </label>
                      <input
                        id="cityVenue"
                        type="text"
                        value={form.cityVenue}
                        onChange={(e) => handleFieldChange('cityVenue', e.target.value)}
                        placeholder="e.g., ITC Grand Chola, Chennai"
                        className={`mt-2 w-full rounded-sm border bg-[#FAF8F5] px-4 py-3 text-sm text-[#1F1C1A] placeholder:text-[#68615B]/60 focus:outline-none focus:ring-1 ${
                          errors.cityVenue
                            ? 'border-[#B5654D] focus:ring-[#B5654D]'
                            : 'border-[#E5DDD3] focus:border-[#B5654D] focus:ring-[#B5654D]'
                        }`}
                      />
                      {errors.cityVenue && (
                        <p className="mt-1.5 text-xs text-[#B5654D]">{errors.cityVenue}</p>
                      )}
                    </div>
                  </div>

                  {/* Events Needed Multi-Select Pills */}
                  <div>
                    <span className="block text-xs font-medium tracking-[0.12em] uppercase text-[#1F1C1A]">
                      Events Needed *
                    </span>
                    <div className="mt-2.5 flex flex-wrap gap-2.5">
                      {EVENT_OPTIONS.map((evt) => {
                        const selected = form.events.includes(evt);
                        return (
                          <button
                            key={evt}
                            type="button"
                            onClick={() => toggleEvent(evt)}
                            aria-pressed={selected}
                            className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-2 text-xs font-medium transition-all duration-200 cursor-pointer ${
                              selected
                                ? 'border-[#B5654D] bg-[#B5654D] text-[#FAF8F5]'
                                : 'border-[#E5DDD3] bg-[#FAF8F5] text-[#68615B] hover:border-[#C4A46D] hover:text-[#1F1C1A]'
                            }`}
                          >
                            {selected && <Check className="h-3.5 w-3.5" strokeWidth={2} />}
                            <span>{evt}</span>
                          </button>
                        );
                      })}
                    </div>
                    {errors.events && (
                      <p className="mt-1.5 text-xs text-[#B5654D]">{errors.events}</p>
                    )}
                  </div>

                  {/* Estimated Guest Count */}
                  <div>
                    <span className="block text-xs font-medium tracking-[0.12em] uppercase text-[#1F1C1A]">
                      Estimated Guest Count
                    </span>
                    <div className="mt-2.5 grid grid-cols-3 gap-2.5">
                      {GUEST_COUNT_OPTIONS.map((count) => {
                        const active = form.guestCount === count;
                        return (
                          <button
                            key={count}
                            type="button"
                            onClick={() => handleFieldChange('guestCount', count)}
                            aria-pressed={active}
                            className={`rounded-sm border py-2.5 text-xs font-medium transition-all duration-200 cursor-pointer ${
                              active
                                ? 'border-[#C4A46D] bg-[#C4A46D]/16 text-[#1F1C1A]'
                                : 'border-[#E5DDD3] bg-[#FAF8F5] text-[#68615B] hover:border-[#C4A46D]/60'
                            }`}
                          >
                            {count}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Wedding Plans */}
                  <div>
                    <label
                      htmlFor="plans"
                      className="block text-xs font-medium tracking-[0.12em] uppercase text-[#1F1C1A]"
                    >
                      Tell us about your wedding plans
                    </label>
                    <textarea
                      id="plans"
                      rows={4}
                      value={form.plans}
                      onChange={(e) => handleFieldChange('plans', e.target.value)}
                      placeholder="Share your venue vibe, rituals, timings, or anything special you envision for your photos and film..."
                      className="mt-2 w-full rounded-sm border border-[#E5DDD3] bg-[#FAF8F5] px-4 py-3 text-sm text-[#1F1C1A] placeholder:text-[#68615B]/60 focus:border-[#B5654D] focus:outline-none focus:ring-1 focus:ring-[#B5654D]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="flex w-full items-center justify-center gap-2 rounded-sm bg-[#B5654D] px-7 py-4 text-xs font-medium tracking-[0.14em] uppercase text-[#FAF8F5] transition-colors duration-300 hover:bg-[#9E523B] cursor-pointer"
                  >
                    <span>Check Availability &amp; Request Custom Quote</span>
                    <ChevronRight className="h-4 w-4" strokeWidth={1.6} />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

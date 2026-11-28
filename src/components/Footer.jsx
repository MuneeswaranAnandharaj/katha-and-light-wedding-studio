import { Mail, MapPin, Phone } from 'lucide-react';
import { NAV_LINKS, STUDIO_CONFIG } from '../data/studioConfig';

export default function Footer() {
  return (
    <footer className="bg-[#161514] text-[#F7F4EF] border-t border-[#2B2724]">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 lg:px-10">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Studio Identity */}
          <div className="md:col-span-5">
            <a href="#top" className="inline-block">
              <span className="font-serif text-3xl font-medium text-[#F7F4EF]">
                Katha <span className="italic font-normal text-[#C4A46D]">&amp;</span> Light
              </span>
            </a>
            <p className="mt-2 text-xs tracking-[0.2em] uppercase text-[#C4A46D]">
              {STUDIO_CONFIG.tagline}
            </p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#F7F4EF]/70">
              Luxury wedding photography and 4K candid cinema studio rooted in {STUDIO_CONFIG.city}
              — crafting heirloom visual stories across India and destination venues worldwide.
            </p>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#C4A46D]">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#F7F4EF]/80">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="transition-colors hover:text-[#C4A46D]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li>
                <a href="#inquiry" className="transition-colors hover:text-[#C4A46D]">
                  Check Wedding Dates
                </a>
              </li>
            </ul>
          </div>

          {/* Direct Studio Contact */}
          <div className="md:col-span-4">
            <p className="text-[11px] font-medium tracking-[0.18em] uppercase text-[#C4A46D]">
              Chennai Studio &amp; Bookings
            </p>
            <ul className="mt-4 space-y-3 text-sm text-[#F7F4EF]/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#B5654D]" strokeWidth={1.5} />
                <span>{STUDIO_CONFIG.neighborhood}, Tamil Nadu · Destination Worldwide</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#B5654D]" strokeWidth={1.5} />
                <a
                  href={`https://wa.me/${STUDIO_CONFIG.whatsappDigits}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#C4A46D] transition-colors"
                >
                  {STUDIO_CONFIG.phoneDisplay} (Call / WhatsApp)
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-[#B5654D]" strokeWidth={1.5} />
                <a
                  href={`mailto:${STUDIO_CONFIG.email}`}
                  className="hover:text-[#C4A46D] transition-colors"
                >
                  {STUDIO_CONFIG.email}
                </a>
              </li>
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium tracking-[0.14em] uppercase">
              <a
                href={STUDIO_CONFIG.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="whitespace-nowrap text-[#F7F4EF]/80 underline decoration-[#C4A46D]/60 underline-offset-4 transition-colors hover:text-[#C4A46D]"
              >
                Instagram ({STUDIO_CONFIG.instagramHandle})
              </a>
              <a
                href={STUDIO_CONFIG.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="whitespace-nowrap text-[#F7F4EF]/80 underline decoration-[#C4A46D]/60 underline-offset-4 transition-colors hover:text-[#C4A46D]"
              >
                YouTube
              </a>
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-[#2B2724] pt-7 text-xs text-[#F7F4EF]/55 sm:flex-row">
          <p>
            © {STUDIO_CONFIG.copyrightYear} {STUDIO_CONFIG.name} Studio. All rights reserved.
          </p>
          <p>Handcrafted with care in {STUDIO_CONFIG.city}</p>
        </div>
      </div>
    </footer>
  );
}

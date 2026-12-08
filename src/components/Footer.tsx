import { ArrowUpRight, Calendar, Clock, Instagram, MapPin, Phone } from 'lucide-react';
import { BUSINESS_INFO, SITE_IMAGES } from '../data/bakeryData';

interface FooterProps {
  onOpenReserve: () => void;
}

export function Footer({ onOpenReserve }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer
      id="visit"
      className="bg-[#3D362F] text-[#FAF8F5] border-t border-[#80998F]/30"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#top"
              className="inline-flex items-center gap-3.5 group"
            >
              <span className="h-16 w-16 rounded-full bg-[#FAF8F5] p-1 overflow-hidden flex items-center justify-center shrink-0 border border-[#DCCAB5]">
                <img
                  src={SITE_IMAGES.logo}
                  alt={BUSINESS_INFO.name}
                  className="h-full w-full object-contain scale-110"
                />
              </span>
              <span className="font-display text-3xl font-semibold tracking-tight text-[#FAF8F5] group-hover:text-[#DCCAB5] transition-colors">
                {BUSINESS_INFO.name}
              </span>
            </a>
            <p className="mt-3 text-sm sm:text-[15px] text-[#DCCAB5] leading-relaxed max-w-sm">
              {BUSINESS_INFO.tagline}
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenReserve}
                className="inline-flex items-center gap-2 px-4 py-2 min-h-[40px] rounded-sm bg-[#C37D63] text-[#3D362F] text-xs font-semibold hover:bg-[#DCCAB5] transition-colors cursor-pointer"
              >
                <Calendar className="w-3.5 h-3.5" strokeWidth={1.75} />
                <span>Book a Table</span>
              </button>

              <a
                href={BUSINESS_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-[#FAF8F5] hover:text-[#DCCAB5] transition-colors"
              >
                <Instagram className="w-4 h-4 text-[#C37D63]" strokeWidth={1.75} />
                <span>{BUSINESS_INFO.instagramHandle}</span>
              </a>
            </div>
          </div>

          {/* Visit & Address */}
          <div className="md:col-span-4 space-y-3">
            <h3 className="text-xs font-medium tracking-[0.16em] uppercase text-[#80998F]">
              Visit the Bakery
            </h3>
            <div className="flex items-start gap-2.5 text-sm text-[#FAF8F5]/90 leading-relaxed">
              <MapPin
                className="w-4 h-4 text-[#C37D63] shrink-0 mt-0.5"
                strokeWidth={1.75}
              />
              <div>
                <p>{BUSINESS_INFO.addressLine1}</p>
                <p>{BUSINESS_INFO.addressLine2}</p>
                <p className="text-xs text-[#DCCAB5] mt-1">
                  {BUSINESS_INFO.landmark}
                </p>
              </div>
            </div>

            <a
              href={BUSINESS_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 pt-1 text-sm font-medium text-[#DCCAB5] hover:text-[#FAF8F5] transition-colors"
            >
              <span>Open in Google Maps</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Hours & Contact */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="text-xs font-medium tracking-[0.16em] uppercase text-[#80998F]">
              Hours &amp; Orders
            </h3>
            <div className="flex items-start gap-2.5 text-sm text-[#FAF8F5]/90 tabular-nums">
              <Clock
                className="w-4 h-4 text-[#C37D63] shrink-0 mt-0.5"
                strokeWidth={1.75}
              />
              <span>{BUSINESS_INFO.hours}</span>
            </div>

            <div className="flex items-center gap-2.5 text-sm text-[#FAF8F5]/90 tabular-nums">
              <Phone
                className="w-4 h-4 text-[#C37D63] shrink-0"
                strokeWidth={1.75}
              />
              <a
                href={BUSINESS_INFO.phoneHref}
                className="hover:text-[#DCCAB5] transition-colors"
              >
                {BUSINESS_INFO.phone}
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 pt-8 border-t border-[#FAF8F5]/12 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#DCCAB5]/80">
          <p>
            © {year} {BUSINESS_INFO.name}. Bistupur, Jamshedpur.
          </p>
          <nav aria-label="Footer Navigation" className="flex items-center gap-6">
            <a href="#menu" className="hover:text-[#FAF8F5] transition-colors">
              Menu
            </a>
            <a href="#story" className="hover:text-[#FAF8F5] transition-colors">
              Our Story
            </a>
            <a href="#reserve" className="hover:text-[#FAF8F5] transition-colors">
              Reserve
            </a>
            <a href="#gallery" className="hover:text-[#FAF8F5] transition-colors">
              Gallery
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}

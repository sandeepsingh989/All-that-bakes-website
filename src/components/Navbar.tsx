import { useEffect, useState } from 'react';
import { Menu, ShoppingBag, X } from 'lucide-react';
import { BUSINESS_INFO, SITE_IMAGES } from '../data/bakeryData';

interface NavbarProps {
  bagCount: number;
  onOpenBag: () => void;
  onOpenReserve: () => void;
}

const NAV_LINKS = [
  { label: 'Menu', href: '#menu' },
  { label: 'Our Story', href: '#story' },
  { label: 'Book a Table', href: '#reserve' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Visit Us', href: '#visit' },
];

export function Navbar({ bagCount, onOpenBag, onOpenReserve }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 36);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-200 ${
        scrolled || mobileMenuOpen
          ? 'bg-[#FAF8F5]/95 backdrop-blur-md border-b border-[#DCCAB5]'
          : 'bg-[#FAF8F5]/88 backdrop-blur-sm border-b border-[#80998F]/25'
      }`}
    >
      <div className="max-w-6xl mx-auto px-3 sm:px-6 lg:px-8 h-16 md:h-[74px] flex items-center justify-between gap-2 md:gap-8">
        {/* Zone 1: Brand Emblem + Wordmark Lockup */}
        <a
          href="#top"
          aria-label={`${BUSINESS_INFO.name} Home`}
          onClick={() => setMobileMenuOpen(false)}
          className="inline-flex items-center gap-2 sm:gap-2.5 min-w-0 shrink focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C37D63]"
        >
          <span className="h-9 w-9 sm:h-11 sm:w-11 md:h-12 md:w-12 overflow-hidden flex items-center justify-center shrink-0">
            <img
              src={SITE_IMAGES.logo}
              alt=""
              aria-hidden="true"
              className="h-full w-full object-contain mix-blend-multiply scale-115"
            />
          </span>
          <span className="font-display text-lg sm:text-2xl font-semibold tracking-tight text-[#3D362F] truncate">
            {BUSINESS_INFO.name}
          </span>
        </a>

        {/* Zone 2: 5 concise single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#3D362F]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => {
                if (link.href === '#reserve') {
                  e.preventDefault();
                  onOpenReserve();
                }
              }}
              className="relative py-1 whitespace-nowrap shrink-0 text-[#3D362F]/85 hover:text-[#3D362F] transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1.5px] after:bg-[#C37D63] after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform after:duration-200 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#C37D63]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action + mobile drawer trigger */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onOpenBag();
            }}
            aria-label={`Open order bag (${bagCount} items)`}
            className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-4 py-2 min-h-[40px] rounded-sm bg-[#3D362F] text-[#FAF8F5] text-[11px] sm:text-xs font-medium tracking-wide hover:bg-[#A45B41] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C37D63]"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-[#DCCAB5] shrink-0" strokeWidth={1.75} />
            <span>
              <span className="hidden min-[380px]:inline">Order </span>Bag
            </span>
            {bagCount > 0 && (
              <span className="tabular-nums font-semibold text-[#DCCAB5]">
                ({bagCount})
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 sm:w-11 sm:h-11 rounded-sm text-[#3D362F] hover:bg-[#DCCAB5]/40 transition-colors shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C37D63]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation dropdown */}
      {mobileMenuOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMobileMenuOpen(false)}
            className="md:hidden fixed inset-x-0 top-16 bottom-0 bg-[#241E19]/35 z-30"
          />
          <nav
            aria-label="Mobile Navigation"
            className="md:hidden relative z-40 bg-[#FAF8F5] border-t border-[#DCCAB5]/60 border-b border-[#DCCAB5] px-4 sm:px-6 py-3 flex flex-col max-h-[calc(100dvh-4rem)] overflow-y-auto shadow-sm"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  setMobileMenuOpen(false);
                  if (link.href === '#reserve') {
                    e.preventDefault();
                    onOpenReserve();
                  }
                }}
                className="py-3.5 px-1 text-base font-medium text-[#3D362F] border-b border-[#DCCAB5]/45 last:border-b-0 hover:text-[#A45B41] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </>
      )}
    </header>
  );
}

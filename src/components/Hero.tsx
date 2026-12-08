import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowDownRight, Calendar } from 'lucide-react';
import { BUSINESS_INFO, SITE_IMAGES } from '../data/bakeryData';

interface HeroProps {
  onOpenReserve: () => void;
}

export function Hero({ onOpenReserve }: HeroProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const textOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.25]);

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative min-h-[86vh] md:min-h-[90vh] pt-16 md:pt-[72px] flex items-center justify-center overflow-hidden bg-[#3D362F]"
    >
      {/* Real café interior parallax backdrop */}
      <motion.div
        style={{ y: imageY }}
        className="absolute inset-0 -top-10 -bottom-16 will-change-transform"
      >
        <img
          src={SITE_IMAGES.hero}
          alt="Inside All That Bakes in Bistupur featuring sage green walls, terracotta ceiling, and illuminated pastry counter"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#241E19]/88 via-[#241E19]/52 to-[#241E19]/40"
        />
      </motion.div>

      {/* Hero Editorial Focal Anchor */}
      <motion.div
        style={{ opacity: textOpacity }}
        className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center text-[#FAF8F5]"
      >
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="text-xs sm:text-sm tracking-[0.18em] uppercase text-[#DCCAB5] font-medium mb-4"
        >
          {BUSINESS_INFO.neighborhood}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-semibold leading-[1.08] tracking-tight text-[#FAF8F5] [text-wrap:balance] mb-6"
        >
          Jamshedpur’s Neighborhood French Pâtisserie &amp; Café
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-xl mx-auto text-base sm:text-lg text-[#FAF8F5]/92 leading-relaxed mb-9"
        >
          Handcrafted French pastries, baked cheesecakes, toasted sourdough sandwiches, and specialty espresso—made fresh daily on Inner Circle Road.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-wrap items-center justify-center gap-4"
        >
          <a
            href="#menu"
            className="inline-flex items-center gap-2 px-7 py-3.5 min-h-[44px] rounded-sm bg-[#FAF8F5] text-[#3D362F] text-sm font-semibold tracking-wide hover:bg-[#DCCAB5] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF8F5]"
          >
            <span>Explore the Menu</span>
            <ArrowDownRight className="w-4 h-4 text-[#A45B41]" strokeWidth={1.75} />
          </a>

          <button
            type="button"
            onClick={onOpenReserve}
            className="inline-flex items-center gap-2 px-6 py-3.5 min-h-[44px] rounded-sm bg-[#A45B41] text-[#FAF8F5] border border-[#C37D63] text-sm font-semibold tracking-wide hover:bg-[#C37D63] hover:text-[#3D362F] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FAF8F5]"
          >
            <Calendar className="w-4 h-4" strokeWidth={1.75} />
            <span>Book a Table</span>
          </button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-8 text-xs sm:text-sm text-[#DCCAB5]/95 tabular-nums"
        >
          {BUSINESS_INFO.hours}
        </motion.p>
      </motion.div>
    </section>
  );
}

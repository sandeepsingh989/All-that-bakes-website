import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { Calendar } from 'lucide-react';
import { SITE_IMAGES } from '../data/bakeryData';

interface ParallaxInterludeProps {
  onOpenReserve: () => void;
}

export function ParallaxInterlude({ onOpenReserve }: ParallaxInterludeProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const yOffset = useTransform(scrollYProgress, [0, 1], ['-12%', '12%']);

  return (
    <section
      ref={sectionRef}
      aria-label="Café Ambiance & Seating"
      className="relative py-24 md:py-32 overflow-hidden bg-[#3D362F]"
    >
      <motion.div
        style={{ y: yOffset }}
        className="absolute inset-0 -top-16 -bottom-16 will-change-transform"
      >
        <img
          src={SITE_IMAGES.parallaxWindow}
          alt="Sunlit street-side window tables and plush pink banquette seating inside All That Bakes"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#241E19]/52"
        />
      </motion.div>

      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="bg-[#FAF8F5]/95 backdrop-blur-sm px-6 py-10 sm:px-12 sm:py-12 rounded-sm border border-[#80998F]/60"
        >
          <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#34473F] mb-3">
            A Place of Comfort &amp; Solace
          </p>
          <blockquote className="font-display text-2xl sm:text-3xl md:text-4xl font-semibold italic leading-snug text-[#3D362F] [text-wrap:balance]">
            “An idyllic café corner in Bistupur to slow down over warm croissants, sourdough plates, and fresh espresso.”
          </blockquote>
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={onOpenReserve}
              className="inline-flex items-center gap-2 px-6 py-3 min-h-[44px] rounded-sm bg-[#3D362F] text-[#FAF8F5] text-sm font-medium hover:bg-[#A45B41] transition-colors cursor-pointer"
            >
              <Calendar className="w-4 h-4 text-[#DCCAB5]" strokeWidth={1.75} />
              <span>Reserve a Seat in Advance</span>
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

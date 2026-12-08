import { motion } from 'motion/react';
import { BUSINESS_INFO, SITE_IMAGES } from '../data/bakeryData';
import { ResilientImage } from './ResilientImage';

const OVERVIEW_PILLARS = [
  {
    index: '01.',
    title: 'Le Cordon Bleu Trained Craft',
    copy: 'Founded by Ruchika Malpani Adesara, holder of Le Cordon Bleu London’s Diplôme de Pâtisserie, bringing authentic European pastry precision to Jamshedpur.',
  },
  {
    index: '02.',
    title: 'From 2017 Studio to Bistupur Café',
    copy: 'What began as a bespoke home baking studio in 2017 grew into a warm, daylight-filled patisserie and café on Inner Circle Road.',
  },
  {
    index: '03.',
    title: 'All-Day Café & Patisserie',
    copy: 'From morning butter croissants and toasted sourdough sandwiches to New York cheesecakes, chocolate tarts, and specialty coffees.',
  },
];

export function StorySection() {
  return (
    <section id="story" className="py-20 md:py-28 bg-[#FAF8F5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Clean 2-column Founder & Café Overview Split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#34473F] mb-3">
              Our Founder &amp; Story
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.15] text-[#3D362F] [text-wrap:balance] mb-5">
              Revolutionising French Pâtisserie in Jamshedpur
            </h2>

            <div className="space-y-4 text-[15px] sm:text-base text-[#5C5248] leading-[1.7] max-w-xl">
              <p>
                Born in India and raised in Hong Kong before settling in Jamshedpur, founder{' '}
                <span className="font-medium text-[#3D362F]">{BUSINESS_INFO.founder}</span>{' '}
                carried a lifelong dream from her school years of running a neighborhood café of her own. After training in London at{' '}
                <span className="font-medium text-[#3D362F]">Le Cordon Bleu</span>{' '}
                to earn the internationally acclaimed <em>Diplôme de Pâtisserie</em> and honing her craft across restaurants and cafés, she launched All That Bakes from a home studio in 2017.
              </p>
              <p>
                What started as bespoke cakes baked to order has grown into a warm, sunlit French patisserie and all-day café in Contractors Area, Bistupur—offering Jamshedpur a calm retreat to enjoy handcrafted pastries, sourdough plates, celebration cakes, and specialty coffee without ever compromising on quality.
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-[#DCCAB5] flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#3D362F]">
              <span>Founded 2017</span>
              <span aria-hidden="true" className="text-[#C37D63]">·</span>
              <span>Le Cordon Bleu London Alumna</span>
              <span aria-hidden="true" className="text-[#C37D63]">·</span>
              <span>Contractors Area, Bistupur</span>
            </div>
          </motion.div>

          {/* Right Column: Cozy Café Interior Photo */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6"
          >
            <div className="h-full min-h-[340px] lg:min-h-[440px] rounded-sm overflow-hidden border border-[#80998F]/60 bg-[#EBF0ED]">
              <ResilientImage
                src={SITE_IMAGES.storyCafeBooth}
                alt="Cozy sage green booth inside All That Bakes with French boulangerie wall art and velvet banquette"
                fallbackTitle="All That Bakes Bistupur"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>

        {/* 3-Column Business Overview Strip */}
        <div className="mt-16 pt-12 border-t border-[#DCCAB5] grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {OVERVIEW_PILLARS.map((pillar, idx) => (
            <motion.div
              key={pillar.index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
            >
              <p className="font-display text-lg italic text-[#A45B41] mb-1.5 tabular-nums">
                {pillar.index}
              </p>
              <h3 className="font-display text-2xl font-semibold text-[#3D362F] mb-2.5">
                {pillar.title}
              </h3>
              <p className="text-[15px] text-[#5C5248] leading-relaxed">
                {pillar.copy}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

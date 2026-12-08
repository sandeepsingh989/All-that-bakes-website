import { motion } from 'motion/react';
import { ArrowUpRight, Instagram } from 'lucide-react';
import {
  BUSINESS_INFO,
  GALLERY_POSTS,
  GUEST_REVIEWS,
} from '../data/bakeryData';
import { ResilientImage } from './ResilientImage';

export function GalleryReviewsSection() {
  return (
    <section id="gallery" className="py-20 md:py-28 bg-[#FAF8F5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Instagram Gallery Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-8 border-b border-[#DCCAB5]"
        >
          <div>
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#A45B41] mb-2">
              {BUSINESS_INFO.instagramHandle} · Inside Bistupur
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#3D362F] [text-wrap:balance]">
              Fresh From Our Counter &amp; Dining Room
            </h2>
          </div>

          <a
            href={BUSINESS_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[40px] rounded-sm border border-[#3D362F] text-[#3D362F] text-sm font-medium hover:bg-[#3D362F] hover:text-[#FAF8F5] transition-colors whitespace-nowrap shrink-0"
          >
            <Instagram className="w-4 h-4" strokeWidth={1.75} />
            <span>Follow {BUSINESS_INFO.instagramHandle}</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        </motion.div>

        {/* 3x2 Visual Showcase Grid using real attached photos */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_POSTS.map((post, idx) => (
            <motion.a
              key={post.id}
              href={BUSINESS_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: Math.min(idx * 0.06, 0.25),
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group block relative aspect-[4/3] overflow-hidden rounded-sm bg-[#F3ECE2] border border-[#DCCAB5]"
            >
              <ResilientImage
                src={post.image}
                alt={post.alt}
                fallbackTitle={post.category}
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#241E19]/85 via-[#241E19]/25 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex flex-col justify-end p-5 text-[#FAF8F5]">
                <p className="text-xs text-[#DCCAB5] mb-1">
                  {post.category} · {BUSINESS_INFO.instagramHandle}
                </p>
                <p className="text-sm leading-snug">{post.caption}</p>
              </div>
            </motion.a>
          ))}
        </div>

        {/* Adjacent Neighborhood Guest Reviews */}
        <div className="mt-20 pt-16 border-t border-[#DCCAB5]">
          <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-3 mb-10">
            <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#3D362F]">
              Google Maps Guest Reviews
            </h3>
            <a
              href={BUSINESS_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-sm text-[#34473F] hover:text-[#A45B41] transition-colors tabular-nums"
            >
              <span>{BUSINESS_INFO.ratingSummary}</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {GUEST_REVIEWS.map((review, idx) => (
              <motion.blockquote
                key={review.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col justify-between p-6 bg-[#F3ECE2]/65 border border-[#DCCAB5] rounded-sm"
              >
                <p className="text-[15px] text-[#3D362F] leading-relaxed">
                  “{review.quote}”
                </p>
                <footer className="mt-6 pt-4 border-t border-[#DCCAB5]/80">
                  <p className="text-sm font-semibold text-[#3D362F]">
                    {review.author}
                  </p>
                  <p className="text-xs text-[#5C5248] mt-0.5">
                    {review.neighborhood} · {review.favoriteItem}
                  </p>
                </footer>
              </motion.blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

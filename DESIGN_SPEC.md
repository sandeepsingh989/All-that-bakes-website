# Design Specification — All That Bakes (Inspired by Wix Template 1799)

## 1. Layout & Section Cadence
- **Sticky Navigation Bar**: Single-row 3-zone header (`68px–76px` desktop, `64px` mobile) transitioning smoothly from translucent warm cream (`rgba(250, 248, 245, 0.85)` with backdrop blur) over the hero to solid `#FAF8F5` with a `1px` `#DCCAB5` hairline border on scroll.
- **Section Order**:
  1. **Full-Bleed Parallax Hero** (`min-h-[82vh]`): Editorial patisserie spread with subtle scroll parallax, warm espresso gradient scrim, centered display headline, Bistupur location line, and primary CTA (`Explore the Menu`).
  2. **Story & Craft Split** (`max-w-6xl`, 12-column asymmetrical grid): Warm narrative paired with `16:9` / `4:3` kitchen imagery and a 3-column patisserie pillar row below.
  3. **Full-Width Parallax Interlude**: Atmospheric kitchen craft band (`translateY` scroll parallax) with centered editorial pull-quote.
  4. **Interactive Menu Showcase** (`max-w-6xl`, 3-column desktop / 2-column tablet / 1-column mobile): Category tabs, live keyword search, eggless toggle, uniform `4:3` cards, quick-view modal, and live Order Bag integration.
  5. **Custom Celebration Cakes & Inquiry Split**: Two-column surface (`#F2ECE4`) pairing custom cake showcase with a functional inquiry form.
  6. **Gallery (`@allthatbakes`) & Guest Reviews**: Editorial masonry-style balanced photo grid paired with adjacent local Jamshedpur guest testimonials.
  7. **Hospitality Footer** (`#3D362F` deep espresso): Address, daily hours, phone, Google Maps link, Instagram link, and copyright.

## 2. Typography
- **Display Font**: `Cormorant Garamond` (500, 600, italic 500) — high-contrast editorial serif capturing the handcrafted patisserie feel of Wix 1799.
  - Hero H1: `clamp(2.5rem, 5vw, 4.25rem)`, `line-height: 1.08`, `text-wrap: balance`.
  - Section H2: `clamp(1.85rem, 3vw, 2.75rem)`, `line-height: 1.15`.
- **Body & UI Font**: `DM Sans` (400, 500, 600) — clean geometric readability (`15px–16px`, `1.6` line-height) with `tabular-nums` for `₹` prices and hours.

## 3. Color Palette (Extracted from Brand Swatch)
- **Warm Cream Canvas (60%)**: `#FAF8F5`
- **Warm Oat / Sand Structural Surface (30%)**: `#DCCAB5` & `#F2ECE4`
- **Sage Eucalyptus Accent**: `#80998F` (used in soft botanical washes and accents; `#34473F` for dark contrast fills)
- **Terracotta Clay Accent (10%)**: `#C37D63` (hover/hairline accents) & `#A45B41` (WCAG AA button fill with `#FAF8F5` text)
- **Deep Espresso Ink**: `#3D362F` (primary text & dark buttons) & `#6B6056` (secondary prose)

## 4. Imagery Style
- Soft natural daylight, travertine & stoneware surfaces, `4:3` product framing (`overflow-hidden`, `object-cover`, `rounded-sm` crisp editorial edges), warm espresso scrims on full-bleed hero/parallax photography, and CSS/SVG fallback containers.

## 5. Animations & Interactions
- **Scroll Parallax**: Compositor-only `translateY` transforms (`useScroll` + `useTransform`) on the Hero and Kitchen Interlude bands.
- **Scroll Reveals**: Gentle upward settle (`y: 24 -> 0`, `opacity: 0 -> 1`, `duration: 0.65s`, `cubic-bezier(0.22, 1, 0.36, 1)`) triggered once via `whileInView`.
- **Hover Micro-Interactions**: `200ms` transitions on nav underlines, `scale(1.04)` image zoom inside clipped frames, and `2px` card elevation lift.
- **Interactive States**: Live category filtering, search, eggless toggle, quick-view modal, slide-over order bag drawer, and custom cake inquiry confirmation.

## 6. Responsive & Static Hosting Architecture
- Breakpoints: Mobile (`<640px`, single-column stacks, `64px` top bar), Tablet (`md: 768px`, 2-column menu grid), Desktop (`lg: 1024px+`, 12-column splits and 3-column menu grids inside `max-w-6xl`).
- Configured with `base: './'` in `vite.config.ts` and ES-imported local assets so all paths remain relative for GitHub Pages and Vercel deployment.

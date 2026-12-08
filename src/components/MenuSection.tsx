import { useMemo, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Plus, Search } from 'lucide-react';
import {
  BUSINESS_INFO,
  MENU_CATEGORIES,
  MENU_ITEMS,
  MenuCategory,
  MenuItem,
} from '../data/bakeryData';

interface MenuSectionProps {
  onAddToBag: (item: MenuItem) => void;
}

export function MenuSection({ onAddToBag }: MenuSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<MenuCategory>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [vegOnly, setVegOnly] = useState(false);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      const matchesCat =
        selectedCategory === 'All' || item.category === selectedCategory;
      const matchesVeg = !vegOnly || item.dietary === 'Veg';
      const matchesSearch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.subCategory.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return matchesCat && matchesVeg && matchesSearch;
    });
  }, [selectedCategory, searchQuery, vegOnly]);

  const groupedMenu = useMemo(() => {
    const groups: Record<string, MenuItem[]> = {};
    for (const item of filteredItems) {
      const key =
        selectedCategory === 'All'
          ? `${item.category} — ${item.subCategory}`
          : item.subCategory;
      if (!groups[key]) groups[key] = [];
      groups[key].push(item);
    }
    return Object.entries(groups);
  }, [filteredItems, selectedCategory]);

  const handleAdd = (item: MenuItem) => {
    onAddToBag(item);
    setJustAddedId(item.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === item.id ? null : curr));
    }, 1100);
  };

  return (
    <section
      id="menu"
      className="py-20 md:py-28 bg-[#FAF8F5] border-t border-[#DCCAB5]"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#DCCAB5]"
        >
          <div>
            <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#A45B41] mb-2">
              Food &amp; Beverage Price List
            </p>
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-[#3D362F] [text-wrap:balance]">
              Café &amp; Patisserie Menu
            </h2>
          </div>
          <div className="flex flex-col items-start md:items-end gap-2">
            <p className="text-sm text-[#5C5248] max-w-md md:text-right leading-relaxed">
              Full dine-in &amp; takeaway price list featuring specialty coffees, cold brews, sourdough sandwiches, viennoiserie, cheesecakes, and gift hampers.
            </p>
            <a
              href={BUSINESS_INFO.zomatoMenuUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-medium text-[#34473F] hover:text-[#A45B41] transition-colors"
            >
              <span>Live Zomato Menu Reference</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>
        </motion.div>

        {/* Interactive Filter Bar */}
        <div className="mt-8 flex flex-col gap-4">
          <div
            role="tablist"
            aria-label="Menu Categories"
            className="flex items-center gap-1.5 overflow-x-auto pb-1"
          >
            {MENU_CATEGORIES.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 min-h-[40px] rounded-sm text-xs sm:text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C37D63] ${
                    isActive
                      ? 'bg-[#3D362F] text-[#FAF8F5]'
                      : 'bg-[#F3ECE2] text-[#3D362F] hover:bg-[#DCCAB5]/80'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="relative flex-1 sm:flex-initial min-w-[240px] sm:w-80">
              <Search
                className="w-4 h-4 text-[#5C5248] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
                strokeWidth={1.75}
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search latte, sourdough, cheesecake..."
                aria-label="Search menu items"
                className="w-full pl-9 pr-3 py-2 min-h-[40px] text-sm bg-[#FAF8F5] border border-[#DCCAB5] rounded-sm text-[#3D362F] placeholder:text-[#5C5248]/75 focus:outline-none focus:border-[#3D362F]"
              />
            </div>

            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={() => setVegOnly((prev) => !prev)}
                aria-pressed={vegOnly}
                className={`px-4 py-2 min-h-[40px] rounded-sm text-xs sm:text-sm font-medium border transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#34473F] ${
                  vegOnly
                    ? 'bg-[#34473F] text-[#FAF8F5] border-[#34473F]'
                    : 'bg-[#EBF0ED] text-[#3D362F] border-[#80998F]/60 hover:border-[#34473F]'
                }`}
              >
                Veg &amp; Eggless Only
              </button>
              <span className="text-xs text-[#5C5248] tabular-nums hidden sm:inline">
                {filteredItems.length} items
              </span>
            </div>
          </div>
        </div>

        {/* Clean Price List Ledger (No Menu Pictures) */}
        {filteredItems.length === 0 ? (
          <div className="mt-12 py-16 px-6 text-center bg-[#F3ECE2] border border-[#DCCAB5] rounded-sm">
            <p className="font-display text-2xl font-semibold text-[#3D362F] mb-2">
              No menu items match your filter
            </p>
            <p className="text-sm text-[#5C5248] mb-5">
              Try clearing your search or switching back to all food and beverage categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('All');
                setSearchQuery('');
                setVegOnly(false);
              }}
              className="px-5 py-2.5 min-h-[40px] rounded-sm bg-[#3D362F] text-[#FAF8F5] text-sm font-medium hover:bg-[#A45B41] transition-colors cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-12 space-y-12">
            {groupedMenu.map(([groupTitle, items]) => (
              <div key={groupTitle}>
                <h3 className="font-display text-2xl font-semibold text-[#34473F] pb-2.5 mb-5 border-b border-[#80998F]/45">
                  {groupTitle}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-5">
                  {items.map((item) => {
                    const isJustAdded = justAddedId === item.id;
                    return (
                      <div
                        key={item.id}
                        className="pb-4 border-b border-[#DCCAB5]/70 flex items-start justify-between gap-4"
                      >
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-baseline gap-x-2">
                            <span className="text-base font-semibold text-[#3D362F]">
                              {item.name}
                            </span>
                            <span className="text-xs text-[#5C5248]">
                              · {item.dietary}
                            </span>
                          </div>
                          <p className="mt-1 text-sm text-[#5C5248] leading-relaxed">
                            {item.description}
                          </p>
                        </div>

                        <div className="flex items-center gap-3 shrink-0 pt-0.5">
                          <span className="text-[15px] font-semibold text-[#3D362F] tabular-nums">
                            ₹{item.price}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleAdd(item)}
                            aria-label={`Add ${item.name} to bag`}
                            className={`inline-flex items-center gap-1 px-3 py-1.5 min-h-[36px] rounded-sm text-xs font-medium transition-colors cursor-pointer whitespace-nowrap ${
                              isJustAdded
                                ? 'bg-[#34473F] text-[#FAF8F5]'
                                : 'bg-[#F3ECE2] text-[#3D362F] border border-[#DCCAB5] hover:bg-[#3D362F] hover:text-[#FAF8F5]'
                            }`}
                          >
                            <Plus className="w-3 h-3" strokeWidth={2} />
                            <span>{isJustAdded ? 'Added' : 'Add'}</span>
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StorySection } from './components/StorySection';
import { ParallaxInterlude } from './components/ParallaxInterlude';
import { MenuSection } from './components/MenuSection';
import { ReserveAndCakesSection } from './components/ReserveAndCakesSection';
import { GalleryReviewsSection } from './components/GalleryReviewsSection';
import { Footer } from './components/Footer';
import { BagEntry, OrderBagDrawer } from './components/OrderBagDrawer';
import { ReservationModal } from './components/ReservationModal';
import { MenuItem } from './data/bakeryData';

export default function App() {
  const [bagEntries, setBagEntries] = useState<BagEntry[]>([]);
  const [bagOpen, setBagOpen] = useState(false);
  const [reserveOpen, setReserveOpen] = useState(false);

  const handleAddToBag = (item: MenuItem) => {
    setBagEntries((prev) => {
      const existing = prev.find((entry) => entry.item.id === item.id);
      if (existing) {
        return prev.map((entry) =>
          entry.item.id === item.id
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [...prev, { item, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setBagEntries((prev) =>
      prev
        .map((entry) =>
          entry.item.id === id
            ? { ...entry, quantity: entry.quantity + delta }
            : entry
        )
        .filter((entry) => entry.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string) => {
    setBagEntries((prev) => prev.filter((entry) => entry.item.id !== id));
  };

  const totalCount = bagEntries.reduce((sum, entry) => sum + entry.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#3D362F] overflow-x-clip">
      <Navbar
        bagCount={totalCount}
        onOpenBag={() => setBagOpen(true)}
        onOpenReserve={() => setReserveOpen(true)}
      />

      <main className="flex-1">
        <Hero onOpenReserve={() => setReserveOpen(true)} />
        <StorySection />
        <ParallaxInterlude onOpenReserve={() => setReserveOpen(true)} />
        <MenuSection onAddToBag={handleAddToBag} />
        <ReserveAndCakesSection />
        <GalleryReviewsSection />
      </main>

      <Footer onOpenReserve={() => setReserveOpen(true)} />

      <OrderBagDrawer
        isOpen={bagOpen}
        onClose={() => setBagOpen(false)}
        entries={bagEntries}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearBag={() => setBagEntries([])}
      />

      <ReservationModal
        isOpen={reserveOpen}
        onClose={() => setReserveOpen(false)}
      />
    </div>
  );
}

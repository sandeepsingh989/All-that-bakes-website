import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CheckCircle2,
  MessageCircle,
  Minus,
  Phone,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { buildWhatsAppUrl, BUSINESS_INFO, MenuItem } from '../data/bakeryData';

export interface BagEntry {
  item: MenuItem;
  quantity: number;
}

interface ConfirmedPickup {
  id: string;
  itemsSummary: string;
  subtotal: number;
  customerName: string;
  customerPhone: string;
  pickupTime: string;
}

interface OrderBagDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  entries: BagEntry[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onClearBag: () => void;
}

export function OrderBagDrawer({
  isOpen,
  onClose,
  entries,
  onUpdateQuantity,
  onRemoveItem,
  onClearBag,
}: OrderBagDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [pickupTime, setPickupTime] = useState('Today · 5:00 PM');
  const [confirmedOrder, setConfirmedOrder] = useState<ConfirmedPickup | null>(
    null
  );

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  const subtotal = entries.reduce(
    (sum, entry) => sum + entry.item.price * entry.quantity,
    0
  );

  const handleConfirmOrder = () => {
    const orderNum = `ATB-${Math.floor(1000 + Math.random() * 9000)}`;
    const itemsSummary = entries
      .map(
        ({ item, quantity }) =>
          `• ${quantity}x ${item.name} (₹${item.price * quantity})`
      )
      .join('\n');

    setConfirmedOrder({
      id: orderNum,
      itemsSummary,
      subtotal,
      customerName: customerName.trim(),
      customerPhone: customerPhone.trim(),
      pickupTime,
    });
    onClearBag();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Pickup Order Bag"
          className="fixed inset-0 z-50 flex justify-end"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#26201B]/55 backdrop-blur-xs"
          />

          {/* Drawer Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-md bg-[#FAF8F5] h-full flex flex-col border-l border-[#DCCAB5]"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-[#DCCAB5] flex items-center justify-between">
              <h2 className="font-display text-2xl font-semibold text-[#3D362F]">
                Pickup Order Bag
              </h2>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close order bag"
                className="w-10 h-10 inline-flex items-center justify-center rounded-sm text-[#3D362F] hover:bg-[#F2ECE4] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {confirmedOrder ? (
                <div className="py-8 space-y-5">
                  <div className="inline-flex items-center justify-center w-11 h-11 rounded-sm bg-[#34473F] text-[#FAF8F5]">
                    <CheckCircle2 className="w-6 h-6" strokeWidth={1.75} />
                  </div>
                  <h3 className="font-display text-2xl font-semibold text-[#3D362F]">
                    Pickup Request #{confirmedOrder.id}
                  </h3>
                  <p className="text-sm text-[#6B6056] leading-relaxed">
                    Your bakery selection for{' '}
                    <span className="font-medium text-[#3D362F]">
                      {confirmedOrder.pickupTime}
                    </span>{' '}
                    is ready to send. Message us on WhatsApp or call our Bistupur counter to confirm fresh oven availability and pay on pickup.
                  </p>
                  <div className="p-4 bg-[#F2ECE4] border border-[#DCCAB5] rounded-sm text-sm text-[#3D362F] space-y-1">
                    <p className="font-medium">{BUSINESS_INFO.addressLine1}</p>
                    <p className="text-[#6B6056]">{BUSINESS_INFO.hours}</p>
                    <p className="text-xs font-medium text-[#3D362F] pt-1 tabular-nums">
                      Estimated Total: ₹{confirmedOrder.subtotal}
                    </p>
                  </div>
                  <div className="flex flex-col gap-2.5 pt-2">
                    <a
                      href={buildWhatsAppUrl(
                        `Hello All That Bakes! Pickup Order Request (#${confirmedOrder.id}):\n` +
                          (confirmedOrder.customerName
                            ? `Name: ${confirmedOrder.customerName}\n`
                            : '') +
                          (confirmedOrder.customerPhone
                            ? `Phone: ${confirmedOrder.customerPhone}\n`
                            : '') +
                          `Pickup Time: ${confirmedOrder.pickupTime}\n\n` +
                          `Items:\n${confirmedOrder.itemsSummary}\n\n` +
                          `Estimated Total: ₹${confirmedOrder.subtotal}`
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 py-3 px-4 min-h-[44px] rounded-sm bg-[#34473F] text-[#FAF8F5] text-sm font-medium hover:bg-[#A45B41] transition-colors"
                    >
                      <MessageCircle className="w-4 h-4" />
                      <span>Send Order via WhatsApp</span>
                    </a>
                    <a
                      href={BUSINESS_INFO.phoneHref}
                      className="inline-flex items-center justify-center gap-2 py-3 px-4 min-h-[44px] rounded-sm bg-[#3D362F] text-[#FAF8F5] text-sm font-medium hover:bg-[#A45B41] transition-colors"
                    >
                      <Phone className="w-4 h-4" />
                      <span>Call Counter · {BUSINESS_INFO.phone}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmedOrder(null);
                        onClose();
                      }}
                      className="py-2.5 px-4 min-h-[40px] rounded-sm border border-[#DCCAB5] text-sm font-medium text-[#3D362F] hover:border-[#3D362F] cursor-pointer"
                    >
                      Continue Browsing
                    </button>
                  </div>
                </div>
              ) : entries.length === 0 ? (
                <div className="py-16 text-center space-y-3">
                  <p className="font-display text-2xl font-semibold text-[#3D362F]">
                    Your bag is empty
                  </p>
                  <p className="text-sm text-[#6B6056] max-w-xs mx-auto">
                    Add flaky butter croissants, baked cheesecakes, or specialty lattes from our daily menu.
                  </p>
                  <a
                    href="#menu"
                    onClick={onClose}
                    className="inline-block mt-3 px-5 py-2.5 min-h-[40px] rounded-sm bg-[#3D362F] text-[#FAF8F5] text-sm font-medium hover:bg-[#A45B41] transition-colors"
                  >
                    Browse Menu
                  </a>
                </div>
              ) : (
                <div className="space-y-6">
                  <ul className="divide-y divide-[#DCCAB5]">
                    {entries.map(({ item, quantity }) => (
                      <li key={item.id} className="py-4 first:pt-0 flex gap-4">
                        <div className="flex-1 min-w-0">
                          <h3 className="font-display text-lg font-semibold text-[#3D362F] truncate">
                            {item.name}
                          </h3>
                          <p className="text-xs text-[#5C5248] mt-0.5 tabular-nums">
                            ₹{item.price} · {item.subCategory} · {item.dietary}
                          </p>

                          <div className="mt-3 flex items-center gap-3">
                            <div className="inline-flex items-center border border-[#DCCAB5] rounded-sm bg-[#FAF8F5]">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.id, -1)}
                                aria-label={`Decrease quantity of ${item.name}`}
                                className="w-8 h-8 inline-flex items-center justify-center text-[#3D362F] hover:bg-[#F2ECE4] cursor-pointer"
                              >
                                <Minus className="w-3.5 h-3.5" />
                              </button>
                              <span className="px-2.5 text-xs font-medium tabular-nums">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(item.id, 1)}
                                aria-label={`Increase quantity of ${item.name}`}
                                className="w-8 h-8 inline-flex items-center justify-center text-[#3D362F] hover:bg-[#F2ECE4] cursor-pointer"
                              >
                                <Plus className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <button
                              type="button"
                              onClick={() => onRemoveItem(item.id)}
                              aria-label={`Remove ${item.name}`}
                              className="p-1.5 text-[#6B6056] hover:text-[#A45B41] cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        <div className="text-sm font-semibold text-[#3D362F] tabular-nums shrink-0">
                          ₹{item.price * quantity}
                        </div>
                      </li>
                    ))}
                  </ul>

                  {/* Pickup Details */}
                  <div className="pt-4 border-t border-[#DCCAB5] space-y-3">
                    <p className="text-xs font-medium uppercase tracking-wider text-[#6B6056]">
                      Bistupur Counter Pickup
                    </p>
                    <input
                      type="text"
                      value={customerName}
                      onChange={(e) => setCustomerName(e.target.value)}
                      placeholder="Your name"
                      aria-label="Your name for pickup"
                      className="w-full px-3 py-2 min-h-[40px] text-sm bg-[#FAF8F5] border border-[#DCCAB5] rounded-sm text-[#3D362F] focus:outline-none focus:border-[#3D362F]"
                    />
                    <input
                      type="tel"
                      value={customerPhone}
                      onChange={(e) => setCustomerPhone(e.target.value)}
                      placeholder="Phone number"
                      aria-label="Phone number for pickup"
                      className="w-full px-3 py-2 min-h-[40px] text-sm bg-[#FAF8F5] border border-[#DCCAB5] rounded-sm text-[#3D362F] tabular-nums focus:outline-none focus:border-[#3D362F]"
                    />
                    <select
                      value={pickupTime}
                      onChange={(e) => setPickupTime(e.target.value)}
                      aria-label="Preferred pickup time"
                      className="w-full px-3 py-2 min-h-[40px] text-sm bg-[#FAF8F5] border border-[#DCCAB5] rounded-sm text-[#3D362F] focus:outline-none focus:border-[#3D362F]"
                    >
                      <option value="Today · 1:00 PM">Today · 1:00 PM</option>
                      <option value="Today · 5:00 PM">Today · 5:00 PM</option>
                      <option value="Today · 7:30 PM">Today · 7:30 PM</option>
                      <option value="Tomorrow · 12:30 PM">Tomorrow · 12:30 PM</option>
                    </select>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Subtotal & Checkout CTA */}
            {entries.length > 0 && !confirmedOrder && (
              <div className="p-6 border-t border-[#DCCAB5] bg-[#F2ECE4]/60 space-y-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm text-[#6B6056]">
                    Estimated Total (Pay at Counter)
                  </span>
                  <span className="font-display text-2xl font-semibold text-[#3D362F] tabular-nums">
                    ₹{subtotal}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={handleConfirmOrder}
                  className="w-full py-3.5 px-5 min-h-[44px] rounded-sm bg-[#3D362F] text-[#FAF8F5] text-sm font-semibold tracking-wide hover:bg-[#A45B41] transition-colors cursor-pointer"
                >
                  Confirm Pickup Request
                </button>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}

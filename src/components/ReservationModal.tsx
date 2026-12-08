import { FormEvent, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, Check, MessageCircle, Phone, X } from 'lucide-react';
import { buildWhatsAppUrl, BUSINESS_INFO } from '../data/bakeryData';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function ReservationModal({ isOpen, onClose }: ReservationModalProps) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [date, setDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('5:30 PM');
  const [guests, setGuests] = useState('2 Guests');
  const [seating, setSeating] = useState('Plush Terracotta Banquette');
  const [error, setError] = useState('');
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isOpen, onClose]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !date) {
      setError('Please enter your name, phone number, and date.');
      return;
    }
    setError('');
    setConfirmedRef(`ATB-TBL-${Math.floor(1000 + Math.random() * 9000)}`);
  };

  const whatsappHref = confirmedRef
    ? buildWhatsAppUrl(
        `Hello All That Bakes! I would like to book a table (${confirmedRef}):\n` +
          `Name: ${name.trim()}\n` +
          `Phone: ${phone.trim()}\n` +
          `Date: ${date}\n` +
          `Time: ${timeSlot}\n` +
          `Party Size: ${guests}\n` +
          `Seating: ${seating}`
      )
    : '#';

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Reserve a Table"
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#241E19]/65 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-lg bg-[#FAF8F5] border border-[#DCCAB5] rounded-sm p-6 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#DCCAB5]">
              <div>
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#34473F]">
                  Bistupur Café Seating
                </p>
                <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#3D362F] mt-1">
                  Book a Table in Advance
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close table reservation dialog"
                className="w-9 h-9 inline-flex items-center justify-center rounded-sm text-[#3D362F] hover:bg-[#F3ECE2] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {confirmedRef ? (
              <div className="pt-6 space-y-5">
                <div className="inline-flex items-center justify-center w-11 h-11 rounded-sm bg-[#34473F] text-[#FAF8F5]">
                  <Check className="w-5 h-5" strokeWidth={2} />
                </div>
                <h3 className="font-display text-2xl font-semibold text-[#3D362F]">
                  Table Request #{confirmedRef}
                </h3>
                <p className="text-sm text-[#5C5248] leading-relaxed">
                  We have prepared your seating request for{' '}
                  <span className="font-medium text-[#3D362F]">{guests}</span> on{' '}
                  <span className="font-medium text-[#3D362F]">{date} at {timeSlot}</span> ({seating}). Send on WhatsApp or call our counter to confirm immediately.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-sm bg-[#34473F] text-[#FAF8F5] text-sm font-medium hover:bg-[#A45B41] transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <a
                    href={BUSINESS_INFO.phoneHref}
                    className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] rounded-sm bg-[#3D362F] text-[#FAF8F5] text-sm font-medium hover:bg-[#A45B41] transition-colors"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Call {BUSINESS_INFO.phone}</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmedRef(null);
                      onClose();
                    }}
                    className="px-4 py-3 min-h-[44px] rounded-sm border border-[#DCCAB5] text-sm font-medium text-[#3D362F] hover:border-[#3D362F] cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="pt-5 space-y-4" noValidate>
                {error && (
                  <p
                    role="alert"
                    className="p-3 bg-[#A45B41]/10 border border-[#A45B41]/40 text-xs sm:text-sm text-[#A45B41] rounded-sm"
                  >
                    {error}
                  </p>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="block text-xs font-medium text-[#3D362F] mb-1.5">
                      Name
                    </span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="w-full px-3.5 py-2.5 min-h-[44px] bg-[#FAF8F5] border border-[#DCCAB5] rounded-sm text-sm text-[#3D362F] focus:outline-none focus:border-[#3D362F]"
                    />
                  </label>
                  <label className="block">
                    <span className="block text-xs font-medium text-[#3D362F] mb-1.5">
                      Phone Number
                    </span>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 98..."
                      className="w-full px-3.5 py-2.5 min-h-[44px] bg-[#FAF8F5] border border-[#DCCAB5] rounded-sm text-sm text-[#3D362F] tabular-nums focus:outline-none focus:border-[#3D362F]"
                    />
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="block text-xs font-medium text-[#3D362F] mb-1.5">
                      Date
                    </span>
                    <input
                      type="date"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      className="w-full px-3.5 py-2.5 min-h-[44px] bg-[#FAF8F5] border border-[#DCCAB5] rounded-sm text-sm text-[#3D362F] tabular-nums focus:outline-none focus:border-[#3D362F]"
                    />
                  </label>
                  <label className="block">
                    <span className="block text-xs font-medium text-[#3D362F] mb-1.5">
                      Time Slot
                    </span>
                    <select
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                      className="w-full px-3.5 py-2.5 min-h-[44px] bg-[#FAF8F5] border border-[#DCCAB5] rounded-sm text-sm text-[#3D362F] tabular-nums focus:outline-none focus:border-[#3D362F]"
                    >
                      <option value="10:30 AM">10:30 AM</option>
                      <option value="12:30 PM">12:30 PM</option>
                      <option value="3:30 PM">3:30 PM</option>
                      <option value="5:30 PM">5:30 PM</option>
                      <option value="7:30 PM">7:30 PM</option>
                      <option value="9:30 PM">9:30 PM</option>
                    </select>
                  </label>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <label className="block">
                    <span className="block text-xs font-medium text-[#3D362F] mb-1.5">
                      Guests
                    </span>
                    <select
                      value={guests}
                      onChange={(e) => setGuests(e.target.value)}
                      className="w-full px-3.5 py-2.5 min-h-[44px] bg-[#FAF8F5] border border-[#DCCAB5] rounded-sm text-sm text-[#3D362F] focus:outline-none focus:border-[#3D362F]"
                    >
                      <option value="2 Guests">2 Guests</option>
                      <option value="4 Guests">4 Guests</option>
                      <option value="6 Guests">6 Guests</option>
                      <option value="8+ Guests">8+ Guests</option>
                    </select>
                  </label>
                  <label className="block">
                    <span className="block text-xs font-medium text-[#3D362F] mb-1.5">
                      Seating Area
                    </span>
                    <select
                      value={seating}
                      onChange={(e) => setSeating(e.target.value)}
                      className="w-full px-3.5 py-2.5 min-h-[44px] bg-[#FAF8F5] border border-[#DCCAB5] rounded-sm text-sm text-[#3D362F] focus:outline-none focus:border-[#3D362F]"
                    >
                      <option value="Plush Terracotta Banquette">Plush Terracotta Banquette</option>
                      <option value="Sunlit Window Booth">Sunlit Window Booth</option>
                      <option value="Communal High-Top Table">Communal High-Top Table</option>
                      <option value="Any Available">Any Available</option>
                    </select>
                  </label>
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 min-h-[44px] rounded-sm bg-[#A45B41] text-[#FAF8F5] text-sm font-semibold hover:bg-[#3D362F] transition-colors cursor-pointer"
                >
                  <Calendar className="w-4 h-4" strokeWidth={1.75} />
                  <span>Confirm Seat Request</span>
                </button>
              </form>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

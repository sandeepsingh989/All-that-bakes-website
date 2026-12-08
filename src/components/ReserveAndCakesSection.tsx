import { FormEvent, useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, Check, MessageCircle, Phone } from 'lucide-react';
import {
  buildWhatsAppUrl,
  BUSINESS_INFO,
  CUSTOM_CAKE_FLAVORS,
  SITE_IMAGES,
} from '../data/bakeryData';
import { ResilientImage } from './ResilientImage';

type ActiveTab = 'table' | 'cake';

interface TableSubmission {
  refId: string;
  name: string;
  phone: string;
  date: string;
  timeSlot: string;
  guests: string;
  seating: string;
  notes: string;
}

interface CakeSubmission {
  name: string;
  phone: string;
  eventDate: string;
  flavor: string;
  weight: string;
  eggless: boolean;
  notes: string;
}

export function ReserveAndCakesSection() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('table');

  // Table booking state
  const [guestName, setGuestName] = useState('');
  const [guestPhone, setGuestPhone] = useState('');
  const [bookingDate, setBookingDate] = useState('');
  const [timeSlot, setTimeSlot] = useState('5:30 PM');
  const [guests, setGuests] = useState('2 Guests');
  const [seating, setSeating] = useState('Plush Terracotta Banquette');
  const [tableNotes, setTableNotes] = useState('');
  const [tableError, setTableError] = useState('');
  const [tableSubmitted, setTableSubmitted] = useState<TableSubmission | null>(null);

  // Custom cake state
  const [cakeName, setCakeName] = useState('');
  const [cakePhone, setCakePhone] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [flavor, setFlavor] = useState(CUSTOM_CAKE_FLAVORS[0]);
  const [weight, setWeight] = useState('1 kg');
  const [eggless, setEggless] = useState(true);
  const [cakeNotes, setCakeNotes] = useState('');
  const [cakeError, setCakeError] = useState('');
  const [cakeSubmitted, setCakeSubmitted] = useState<CakeSubmission | null>(null);

  const handleTableSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestPhone.trim() || !bookingDate) {
      setTableError('Please enter your name, phone number, and preferred date.');
      return;
    }
    setTableError('');
    setTableSubmitted({
      refId: `ATB-TBL-${Math.floor(1000 + Math.random() * 9000)}`,
      name: guestName.trim(),
      phone: guestPhone.trim(),
      date: bookingDate,
      timeSlot,
      guests,
      seating,
      notes: tableNotes.trim(),
    });
  };

  const handleCakeSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!cakeName.trim() || !cakePhone.trim() || !eventDate) {
      setCakeError('Please enter your name, phone number, and celebration date.');
      return;
    }
    setCakeError('');
    setCakeSubmitted({
      name: cakeName.trim(),
      phone: cakePhone.trim(),
      eventDate,
      flavor,
      weight,
      eggless,
      notes: cakeNotes.trim(),
    });
  };

  return (
    <section
      id="reserve"
      className="py-20 md:py-28 bg-[#EBF0ED] border-y border-[#80998F]/45"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-stretch">
          {/* Left Column: Real Café Seating & Counter Showcase */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex flex-col justify-between gap-8"
          >
            <div>
              <p className="text-xs font-medium tracking-[0.16em] uppercase text-[#34473F] mb-3">
                {activeTab === 'table'
                  ? 'Dine-In Seating Reservations'
                  : 'Bespoke Celebration Cakes'}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold leading-[1.15] text-[#3D362F] [text-wrap:balance] mb-4">
                {activeTab === 'table'
                  ? 'Reserve Your Table on Inner Circle Road'
                  : 'Custom Cakes Baked to Order'}
              </h2>
              <p className="text-[15px] sm:text-base text-[#5C5248] leading-relaxed max-w-xl">
                {activeTab === 'table'
                  ? 'Whether it is a sunlit brunch, an unhurried afternoon coffee catch-up, or an intimate celebration dinner, reserve a plush banquette or window table in advance.'
                  : 'From Belgian Midnight Dark Chocolate to baked New York Cheesecakes and Vanilla Berry layers, our pastry kitchen finishes custom celebration cakes with 24 hours’ notice.'}
              </p>

              <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm text-[#3D362F] tabular-nums">
                {activeTab === 'table' ? (
                  <>
                    <span>{BUSINESS_INFO.hours}</span>
                    <span aria-hidden="true" className="text-[#C37D63]">·</span>
                    <span>Banquette &amp; Window Seating</span>
                    <span aria-hidden="true" className="text-[#C37D63]">·</span>
                    <span>Group High-Top Tables</span>
                  </>
                ) : (
                  <>
                    <span>450g – 500g from ₹1,149</span>
                    <span aria-hidden="true" className="text-[#C37D63]">·</span>
                    <span>Multi-Tier Available</span>
                    <span aria-hidden="true" className="text-[#C37D63]">·</span>
                    <span>Eggless Options</span>
                  </>
                )}
              </div>
            </div>

            <div className="aspect-[4/3] w-full rounded-sm overflow-hidden border border-[#80998F]/60 bg-[#FAF8F5]">
              <ResilientImage
                src={
                  activeTab === 'table'
                    ? SITE_IMAGES.reservationBanquette
                    : SITE_IMAGES.customCakeCounter
                }
                alt={
                  activeTab === 'table'
                    ? 'Tufted terracotta banquette seating and Parisian art inside All That Bakes'
                    : 'All That Bakes illuminated patisserie and cake display counter'
                }
                fallbackTitle={
                  activeTab === 'table' ? 'Café Seating' : 'Custom Cakes Counter'
                }
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>

          {/* Right Column: Dual-Mode Interactive Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 bg-[#FAF8F5] border border-[#DCCAB5] rounded-sm p-6 sm:p-8 lg:p-10 flex flex-col justify-between"
          >
            <div>
              {/* Segmented Mode Tabs */}
              <div
                role="tablist"
                aria-label="Booking and Inquiry Type"
                className="grid grid-cols-2 gap-1.5 p-1 bg-[#F3ECE2] border border-[#DCCAB5] rounded-sm mb-7"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'table'}
                  onClick={() => setActiveTab('table')}
                  className={`py-2.5 px-2 sm:px-3 min-h-[40px] rounded-sm text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    activeTab === 'table'
                      ? 'bg-[#3D362F] text-[#FAF8F5]'
                      : 'text-[#3D362F] hover:bg-[#DCCAB5]/45'
                  }`}
                >
                  Book a Table
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activeTab === 'cake'}
                  onClick={() => setActiveTab('cake')}
                  className={`py-2.5 px-2 sm:px-3 min-h-[40px] rounded-sm text-xs sm:text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                    activeTab === 'cake'
                      ? 'bg-[#3D362F] text-[#FAF8F5]'
                      : 'text-[#3D362F] hover:bg-[#DCCAB5]/45'
                  }`}
                >
                  Custom Cake Inquiry
                </button>
              </div>

              {activeTab === 'table' ? (
                tableSubmitted ? (
                  <div className="space-y-5 py-4">
                    <div className="inline-flex items-center justify-center w-11 h-11 rounded-sm bg-[#34473F] text-[#FAF8F5]">
                      <Check className="w-5 h-5" strokeWidth={2} />
                    </div>
                    <h3 className="font-display text-3xl font-semibold text-[#3D362F]">
                      Seat Request #{tableSubmitted.refId}
                    </h3>
                    <p className="text-sm text-[#5C5248] leading-relaxed">
                      Thank you, <span className="font-medium text-[#3D362F]">{tableSubmitted.name}</span>. Your table request is ready—call our Bistupur café counter to lock in your spot immediately.
                    </p>
                    <div className="p-4 bg-[#F3ECE2] border border-[#DCCAB5] rounded-sm text-sm text-[#3D362F] space-y-1.5 tabular-nums">
                      <p><span className="text-[#5C5248]">Date &amp; Time:</span> {tableSubmitted.date} at {tableSubmitted.timeSlot}</p>
                      <p><span className="text-[#5C5248]">Party Size:</span> {tableSubmitted.guests}</p>
                      <p><span className="text-[#5C5248]">Seating:</span> {tableSubmitted.seating}</p>
                      {tableSubmitted.notes && (
                        <p><span className="text-[#5C5248]">Notes:</span> {tableSubmitted.notes}</p>
                      )}
                    </div>
                    <div className="flex flex-wrap items-center gap-3 pt-2">
                      <a
                        href={buildWhatsAppUrl(
                          `Hello All That Bakes! I would like to book a table (${tableSubmitted.refId}):\n` +
                            `Name: ${tableSubmitted.name}\n` +
                            `Phone: ${tableSubmitted.phone}\n` +
                            `Date: ${tableSubmitted.date}\n` +
                            `Time: ${tableSubmitted.timeSlot}\n` +
                            `Party Size: ${tableSubmitted.guests}\n` +
                            `Seating: ${tableSubmitted.seating}` +
                            (tableSubmitted.notes ? `\nNotes: ${tableSubmitted.notes}` : '')
                        )}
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
                        onClick={() => setTableSubmitted(null)}
                        className="px-4 py-3 min-h-[44px] rounded-sm border border-[#DCCAB5] text-sm font-medium text-[#3D362F] hover:border-[#3D362F] cursor-pointer"
                      >
                        Modify Booking
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleTableSubmit} className="space-y-4" noValidate>
                    <div>
                      <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#3D362F]">
                        Reserve a Seat in Advance
                      </h3>
                      <p className="mt-1 text-sm text-[#5C5248]">
                        Hold a table for breakfast, coffee, or evening desserts.
                      </p>
                    </div>

                    {tableError && (
                      <p
                        role="alert"
                        className="p-3 bg-[#A45B41]/10 border border-[#A45B41]/40 text-xs sm:text-sm text-[#A45B41] rounded-sm"
                      >
                        {tableError}
                      </p>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="block">
                        <span className="block text-xs font-medium text-[#3D362F] mb-1.5">
                          Guest Name
                        </span>
                        <input
                          type="text"
                          required
                          value={guestName}
                          onChange={(e) => setGuestName(e.target.value)}
                          placeholder="e.g., Ananya Sen"
                          className="w-full px-3.5 py-2.5 min-h-[44px] bg-[#FAF8F5] border border-[#DCCAB5] rounded-sm text-sm text-[#3D362F] focus:outline-none focus:border-[#3D362F]"
                        />
                      </label>
                      <label className="block">
                        <span className="block text-xs font-medium text-[#3D362F] mb-1.5">
                          Phone / WhatsApp
                        </span>
                        <input
                          type="tel"
                          required
                          value={guestPhone}
                          onChange={(e) => setGuestPhone(e.target.value)}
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
                          value={bookingDate}
                          onChange={(e) => setBookingDate(e.target.value)}
                          className="w-full px-3.5 py-2.5 min-h-[44px] bg-[#FAF8F5] border border-[#DCCAB5] rounded-sm text-sm text-[#3D362F] tabular-nums focus:outline-none focus:border-[#3D362F]"
                        />
                      </label>
                      <label className="block">
                        <span className="block text-xs font-medium text-[#3D362F] mb-1.5">
                          Preferred Time
                        </span>
                        <select
                          value={timeSlot}
                          onChange={(e) => setTimeSlot(e.target.value)}
                          className="w-full px-3.5 py-2.5 min-h-[44px] bg-[#FAF8F5] border border-[#DCCAB5] rounded-sm text-sm text-[#3D362F] tabular-nums focus:outline-none focus:border-[#3D362F]"
                        >
                          <option value="10:30 AM">10:30 AM (Breakfast)</option>
                          <option value="12:30 PM">12:30 PM (Lunch)</option>
                          <option value="3:30 PM">3:30 PM (Coffee Hour)</option>
                          <option value="5:30 PM">5:30 PM (Evening)</option>
                          <option value="7:30 PM">7:30 PM (Dinner)</option>
                          <option value="9:30 PM">9:30 PM (Late Dessert)</option>
                        </select>
                      </label>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <label className="block">
                        <span className="block text-xs font-medium text-[#3D362F] mb-1.5">
                          Party Size
                        </span>
                        <select
                          value={guests}
                          onChange={(e) => setGuests(e.target.value)}
                          className="w-full px-3.5 py-2.5 min-h-[44px] bg-[#FAF8F5] border border-[#DCCAB5] rounded-sm text-sm text-[#3D362F] focus:outline-none focus:border-[#3D362F]"
                        >
                          <option value="2 Guests">2 Guests</option>
                          <option value="4 Guests">4 Guests</option>
                          <option value="6 Guests">6 Guests</option>
                          <option value="8+ Guests (Communal Table)">8+ Guests (Communal Table)</option>
                        </select>
                      </label>

                      <label className="block">
                        <span className="block text-xs font-medium text-[#3D362F] mb-1.5">
                          Seating Preference
                        </span>
                        <select
                          value={seating}
                          onChange={(e) => setSeating(e.target.value)}
                          className="w-full px-3.5 py-2.5 min-h-[44px] bg-[#FAF8F5] border border-[#DCCAB5] rounded-sm text-sm text-[#3D362F] focus:outline-none focus:border-[#3D362F]"
                        >
                          <option value="Plush Terracotta Banquette">Plush Terracotta Banquette</option>
                          <option value="Sunlit Window Booth">Sunlit Window Booth</option>
                          <option value="Communal High-Top Table">Communal High-Top Table</option>
                          <option value="Any Available Table">Any Available Table</option>
                        </select>
                      </label>
                    </div>

                    <label className="block">
                      <span className="block text-xs font-medium text-[#3D362F] mb-1.5">
                        Occasion or Special Requests (Optional)
                      </span>
                      <textarea
                        rows={2}
                        value={tableNotes}
                        onChange={(e) => setTableNotes(e.target.value)}
                        placeholder="Birthday dessert surprise, high chair, quiet corner..."
                        className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#DCCAB5] rounded-sm text-sm text-[#3D362F] focus:outline-none focus:border-[#3D362F]"
                      />
                    </label>

                    <button
                      type="submit"
                      className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 min-h-[44px] rounded-sm bg-[#A45B41] text-[#FAF8F5] text-sm font-semibold tracking-wide hover:bg-[#3D362F] transition-colors duration-200 cursor-pointer"
                    >
                      <Calendar className="w-4 h-4" strokeWidth={1.75} />
                      <span>Book a Table</span>
                    </button>
                  </form>
                )
              ) : cakeSubmitted ? (
                <div className="space-y-5 py-4">
                  <div className="inline-flex items-center justify-center w-11 h-11 rounded-sm bg-[#34473F] text-[#FAF8F5]">
                    <Check className="w-5 h-5" strokeWidth={2} />
                  </div>
                  <h3 className="font-display text-3xl font-semibold text-[#3D362F]">
                    Cake Inquiry Ready
                  </h3>
                  <p className="text-sm text-[#5C5248] leading-relaxed">
                    Thank you, <span className="font-medium text-[#3D362F]">{cakeSubmitted.name}</span>. Our pastry team confirms custom designs directly by phone or WhatsApp.
                  </p>
                  <div className="p-4 bg-[#F3ECE2] border border-[#DCCAB5] rounded-sm text-sm text-[#3D362F] space-y-1.5 tabular-nums">
                    <p><span className="text-[#5C5248]">Flavor:</span> {cakeSubmitted.flavor}</p>
                    <p><span className="text-[#5C5248]">Weight:</span> {cakeSubmitted.weight} ({cakeSubmitted.eggless ? 'Eggless' : 'Classic'})</p>
                    <p><span className="text-[#5C5248]">Target Date:</span> {cakeSubmitted.eventDate}</p>
                    {cakeSubmitted.notes && (
                      <p><span className="text-[#5C5248]">Notes:</span> {cakeSubmitted.notes}</p>
                    )}
                  </div>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={buildWhatsAppUrl(
                        `Hello All That Bakes! I would like to inquire about a custom cake:\n` +
                          `Name: ${cakeSubmitted.name}\n` +
                          `Phone: ${cakeSubmitted.phone}\n` +
                          `Celebration Date: ${cakeSubmitted.eventDate}\n` +
                          `Flavor: ${cakeSubmitted.flavor}\n` +
                          `Weight: ${cakeSubmitted.weight} (${cakeSubmitted.eggless ? 'Eggless' : 'Classic'})` +
                          (cakeSubmitted.notes ? `\nDesign/Inscription Notes: ${cakeSubmitted.notes}` : '')
                      )}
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
                      onClick={() => setCakeSubmitted(null)}
                      className="px-4 py-3 min-h-[44px] rounded-sm border border-[#DCCAB5] text-sm font-medium text-[#3D362F] hover:border-[#3D362F] cursor-pointer"
                    >
                      New Cake Request
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleCakeSubmit} className="space-y-4" noValidate>
                  <div>
                    <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#3D362F]">
                      Request a Custom Cake
                    </h3>
                    <p className="mt-1 text-sm text-[#5C5248]">
                      Share your celebration date and flavor preferences.
                    </p>
                  </div>

                  {cakeError && (
                    <p
                      role="alert"
                      className="p-3 bg-[#A45B41]/10 border border-[#A45B41]/40 text-xs sm:text-sm text-[#A45B41] rounded-sm"
                    >
                      {cakeError}
                    </p>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block">
                      <span className="block text-xs font-medium text-[#3D362F] mb-1.5">
                        Your Name
                      </span>
                      <input
                        type="text"
                        required
                        value={cakeName}
                        onChange={(e) => setCakeName(e.target.value)}
                        placeholder="e.g., Priya Sharma"
                        className="w-full px-3.5 py-2.5 min-h-[44px] bg-[#FAF8F5] border border-[#DCCAB5] rounded-sm text-sm text-[#3D362F] focus:outline-none focus:border-[#3D362F]"
                      />
                    </label>
                    <label className="block">
                      <span className="block text-xs font-medium text-[#3D362F] mb-1.5">
                        Phone / WhatsApp
                      </span>
                      <input
                        type="tel"
                        required
                        value={cakePhone}
                        onChange={(e) => setCakePhone(e.target.value)}
                        placeholder="+91 98..."
                        className="w-full px-3.5 py-2.5 min-h-[44px] bg-[#FAF8F5] border border-[#DCCAB5] rounded-sm text-sm text-[#3D362F] tabular-nums focus:outline-none focus:border-[#3D362F]"
                      />
                    </label>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <label className="block">
                      <span className="block text-xs font-medium text-[#3D362F] mb-1.5">
                        Celebration Date
                      </span>
                      <input
                        type="date"
                        required
                        value={eventDate}
                        onChange={(e) => setEventDate(e.target.value)}
                        className="w-full px-3.5 py-2.5 min-h-[44px] bg-[#FAF8F5] border border-[#DCCAB5] rounded-sm text-sm text-[#3D362F] tabular-nums focus:outline-none focus:border-[#3D362F]"
                      />
                    </label>
                    <label className="block">
                      <span className="block text-xs font-medium text-[#3D362F] mb-1.5">
                        Cake Size
                      </span>
                      <select
                        value={weight}
                        onChange={(e) => setWeight(e.target.value)}
                        className="w-full px-3.5 py-2.5 min-h-[44px] bg-[#FAF8F5] border border-[#DCCAB5] rounded-sm text-sm text-[#3D362F] focus:outline-none focus:border-[#3D362F]"
                      >
                        <option value="500g">500g (4–6 guests)</option>
                        <option value="1 kg">1 kg (8–12 guests)</option>
                        <option value="1.5 kg">1.5 kg (14–18 guests)</option>
                        <option value="2 kg+ Two-Tier">2 kg+ Two-Tier</option>
                      </select>
                    </label>
                  </div>

                  <label className="block">
                    <span className="block text-xs font-medium text-[#3D362F] mb-1.5">
                      Signature Flavor
                    </span>
                    <select
                      value={flavor}
                      onChange={(e) => setFlavor(e.target.value)}
                      className="w-full px-3.5 py-2.5 min-h-[44px] bg-[#FAF8F5] border border-[#DCCAB5] rounded-sm text-sm text-[#3D362F] focus:outline-none focus:border-[#3D362F]"
                    >
                      {CUSTOM_CAKE_FLAVORS.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
                  </label>

                  <div className="flex items-center gap-3">
                    <input
                      id="cake-eggless-checkbox"
                      type="checkbox"
                      checked={eggless}
                      onChange={(e) => setEggless(e.target.checked)}
                      className="w-4 h-4 accent-[#34473F] cursor-pointer"
                    />
                    <label
                      htmlFor="cake-eggless-checkbox"
                      className="text-sm text-[#3D362F] cursor-pointer"
                    >
                      Prepare 100% eggless sponge
                    </label>
                  </div>

                  <label className="block">
                    <span className="block text-xs font-medium text-[#3D362F] mb-1.5">
                      Inscription or Design Notes
                    </span>
                    <textarea
                      rows={2}
                      value={cakeNotes}
                      onChange={(e) => setCakeNotes(e.target.value)}
                      placeholder="Happy Birthday message, floral palette, or dietary notes..."
                      className="w-full px-3.5 py-2.5 bg-[#FAF8F5] border border-[#DCCAB5] rounded-sm text-sm text-[#3D362F] focus:outline-none focus:border-[#3D362F]"
                    />
                  </label>

                  <button
                    type="submit"
                    className="w-full py-3.5 px-6 min-h-[44px] rounded-sm bg-[#3D362F] text-[#FAF8F5] text-sm font-semibold tracking-wide hover:bg-[#A45B41] transition-colors duration-200 cursor-pointer"
                  >
                    Prepare Custom Cake Request
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

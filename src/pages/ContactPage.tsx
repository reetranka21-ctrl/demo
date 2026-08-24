import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { Mail, Phone, MapPin, Send, HelpCircle, ChevronDown, CheckCircle2, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface ContactPageProps {
  navigate: (route: string) => void;
}

const FAQS = [
  {
    q: 'Do you accept table reservations for walk-ins?',
    a: 'Yes, we always reserve a portion of tables at each location for walk-ins. However, for weekends, brunch hours, and parties of 4 or more, we strongly recommend reserving in advance via our website.',
  },
  {
    q: 'Are your locations laptop and remote-work friendly?',
    a: 'Yes! We have high-speed fibre WiFi and dedicated power outlets along our communal oak tables and quiet corner booths. We ask that guests respect our slow-living atmosphere during peak weekend brunch hours (11:00 AM – 2:30 PM).',
  },
  {
    q: 'Are dogs and pets allowed?',
    a: 'Well-behaved pets on a leash are warmly welcome on our outdoor garden verandas and terrace seating areas at all three locations. Fresh water bowls are always available.',
  },
  {
    q: 'Do you offer vegan, gluten-free, and dairy-free options?',
    a: 'Absolutely. We offer oat, almond, and soy milks for all espresso beverages, alongside dedicated vegan pastries, gluten-free sourdough toasts, and plant-based breakfast bowls.',
  },
  {
    q: 'Do you sell whole coffee beans to take home?',
    a: 'Yes! We sell freshly roasted 250g bags of our signature single-origin beans at the café barista counter or through online ordering. Our baristas can grind them to match your home brew setup.',
  },
];

export const ContactPage: React.FC<ContactPageProps> = ({ navigate }) => {
  const { addToast } = useApp();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('General Inquiry');
  const [message, setMessage] = useState('');
  const [isSent, setIsSent] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSent(true);
    addToast('Your message has been dispatched to our hospitality team.', 'success');
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] pb-24">
      {/* Header */}
      <section className="bg-[#2C1D14] text-[#FAF7F2] py-14 sm:py-20 text-center relative overflow-hidden border-b border-[#3A271D]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <span className="text-xs uppercase tracking-[0.3em] text-[#C9A86A] font-semibold">
            We'd Love to Hear from You
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-normal text-white">
            Contact &amp; Inquiries
          </h1>
          <p className="text-sm sm:text-base text-stone-300 font-light max-w-xl mx-auto leading-relaxed">
            Have questions about our single-origin beans, private dining, or feedback about your visit? Reach out directly.
          </p>
        </div>
      </section>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Contact Details & Form */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-10 border border-[#E8E1D7] shadow-xs space-y-6">
              <h2 className="font-serif text-2xl font-normal text-[#2C1D14]">
                Send a Note
              </h2>

              {isSent ? (
                <div className="p-8 text-center bg-[#FAF7F2] rounded-2xl border border-[#E8E1D7] space-y-3">
                  <CheckCircle2 className="w-10 h-10 text-[#C9A86A] mx-auto" />
                  <h3 className="font-serif text-xl font-semibold text-[#2C1D14]">
                    Message Dispatched!
                  </h3>
                  <p className="text-xs text-[#5C4F45]">
                    Thank you for reaching out, {name}. A member of our management team will reply to {email} shortly.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-semibold uppercase tracking-wider text-[#8C7A6B] block mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Ananya Sharma"
                        className="w-full bg-[#FAF7F2] border border-[#E8E1D7] rounded-xl px-3.5 py-2.5 text-xs text-[#2C1D14] focus:outline-none focus:border-[#2C1D14]"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-semibold uppercase tracking-wider text-[#8C7A6B] block mb-1">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="ananya@example.com"
                        className="w-full bg-[#FAF7F2] border border-[#E8E1D7] rounded-xl px-3.5 py-2.5 text-xs text-[#2C1D14] focus:outline-none focus:border-[#2C1D14]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-[#8C7A6B] block mb-1">
                      Subject
                    </label>
                    <select
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      className="w-full bg-[#FAF7F2] border border-[#E8E1D7] rounded-xl px-3.5 py-2.5 text-xs text-[#2C1D14] focus:outline-none focus:border-[#2C1D14]"
                    >
                      <option value="General Inquiry">General Hospitality Inquiry</option>
                      <option value="Table Reservation">Table Reservation Question</option>
                      <option value="Feedback / Compliments">Experience Feedback / Compliments</option>
                      <option value="Press & Media">Press, Photography &amp; Media</option>
                      <option value="Roastery & Careers">Specialty Roastery &amp; Barista Careers</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-semibold uppercase tracking-wider text-[#8C7A6B] block mb-1">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How can we assist you?"
                      className="w-full bg-[#FAF7F2] border border-[#E8E1D7] rounded-xl p-3.5 text-xs text-[#2C1D14] focus:outline-none focus:border-[#2C1D14]"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 bg-[#2C1D14] hover:bg-[#3E291C] text-[#FAF7F2] text-xs font-bold uppercase tracking-widest rounded-2xl transition-all shadow-sm flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-3.5 h-3.5 text-[#C9A86A]" />
                    <span>Send Message</span>
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Direct Channels Sidebar */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-[#E8E1D7] shadow-xs space-y-5">
              <h3 className="font-serif text-xl font-normal text-[#2C1D14]">
                Direct Contacts
              </h3>

              <div className="space-y-4 text-xs text-[#5C4F45]">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#FAF3E8] flex items-center justify-center text-[#2C1D14] shrink-0">
                    <Phone className="w-4 h-4 text-[#C9A86A]" />
                  </div>
                  <div>
                    <strong className="text-[#2C1D14] block">Flagship Line</strong>
                    <p>+91 (022) 2490-8800</p>
                    <span className="text-[11px] text-[#8C7A6B]">Available 8:00 AM – 10:00 PM</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#FAF3E8] flex items-center justify-center text-[#2C1D14] shrink-0">
                    <Mail className="w-4 h-4 text-[#C9A86A]" />
                  </div>
                  <div>
                    <strong className="text-[#2C1D14] block">Email Support</strong>
                    <p>hello@beaucafe.in</p>
                    <p className="text-[11px] text-[#8C7A6B]">events@beaucafe.in</p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-[#FAF3E8] flex items-center justify-center text-[#2C1D14] shrink-0">
                    <MapPin className="w-4 h-4 text-[#C9A86A]" />
                  </div>
                  <div>
                    <strong className="text-[#2C1D14] block">Flagship Address</strong>
                    <p>42/A Heritage Boulevard, Colaba, Mumbai 400001</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Reservations Banner */}
            <div className="bg-[#1F1D1A] text-white rounded-3xl p-6 sm:p-8 space-y-3">
              <span className="text-xs uppercase tracking-widest text-[#C9A86A] font-bold">
                Table Bookings
              </span>
              <h4 className="font-serif text-xl font-normal">
                Looking to reserve for today or tomorrow?
              </h4>
              <p className="text-xs text-stone-300">
                Use our automated real-time booking engine with instant slot availability check.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => navigate('/reservations')}
                  className="px-5 py-2.5 rounded-full bg-[#C9A86A] hover:bg-[#B89658] text-[#1F1D1A] text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                >
                  Book Table Now
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* FAQs Accordion */}
        <div className="space-y-6 pt-6">
          <div className="text-center space-y-2 max-w-xl mx-auto">
            <span className="text-xs uppercase tracking-[0.25em] text-[#8C7A6B] font-semibold">
              Common Inquiries
            </span>
            <h2 className="font-serif text-3xl font-normal text-[#2C1D14]">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {FAQS.map((faq, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  className="bg-white rounded-2xl border border-[#E8E1D7] overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 font-serif text-base font-semibold text-[#2C1D14] cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#8C7A6B] transition-transform duration-200 shrink-0 ${
                        isOpen ? 'rotate-180 text-[#2C1D14]' : ''
                      }`}
                    />
                  </button>
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        className="px-5 pb-5 text-xs text-[#5C4F45] leading-relaxed border-t border-[#F5F0E8] pt-3"
                      >
                        {faq.a}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

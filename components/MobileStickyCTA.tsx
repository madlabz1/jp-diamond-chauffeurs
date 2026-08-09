'use client';

import React from 'react';
import { Calendar, Phone } from 'lucide-react';

export default function MobileStickyCTA() {
  const scrollToBooking = () => {
    const el = document.getElementById('booking');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-obsidian-200/95 backdrop-blur-xl border-t border-gold/30 p-3 px-4 flex items-center justify-between gap-3 shadow-2xl">
      <a
        href="tel:07834388770"
        className="flex-1 py-3 rounded-lg bg-white/5 border border-gold/40 text-white font-semibold text-xs uppercase tracking-wider flex items-center justify-center gap-2"
      >
        <Phone className="w-4 h-4 text-gold" />
        <span>07834 388770</span>
      </a>

      <button
        onClick={scrollToBooking}
        className="flex-1 py-3 rounded-lg bg-gold-gradient text-obsidian font-bold text-xs uppercase tracking-widest shadow-gold-glow flex items-center justify-center gap-2"
      >
        <Calendar className="w-4 h-4" />
        <span>Book S-Class</span>
      </button>
    </div>
  );
}

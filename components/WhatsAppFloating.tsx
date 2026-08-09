'use client';

import React from 'react';
import { MessageCircle } from 'lucide-react';

export default function WhatsAppFloating() {
  return (
    <a
      href="https://wa.me/447834388770?text=Hello%20JP%20Diamond%20Chauffeurs,%20I%20would%20like%20to%20enquire%20about%20a%20Mercedes%20S-Class%20executive%20chauffeur%20booking."
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 left-6 z-40 p-4 rounded-full bg-[#25D366] text-white shadow-xl hover:scale-110 transition-transform duration-300 flex items-center justify-center group"
      aria-label="Chat on WhatsApp"
    >
      <div className="absolute -top-1 -right-1 w-3 h-3 rounded-full bg-white animate-ping" />
      <MessageCircle className="w-6 h-6 fill-current" />
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs transition-all duration-500 ease-in-out whitespace-nowrap text-xs font-bold uppercase tracking-wider pl-0 group-hover:pl-2">
        WhatsApp Us
      </span>
    </a>
  );
}

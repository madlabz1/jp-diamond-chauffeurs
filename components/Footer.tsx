'use client';

import React from 'react';
import Link from 'next/link';
import { Phone, Mail, MapPin, Gem, ShieldCheck, CreditCard, CalendarCheck } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="bg-obsidian-900 border-t border-gold/20 pt-16 pb-24 md:pb-12 text-gray-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Col */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gold-gradient p-[1px] shadow-gold-glow flex items-center justify-center">
                <div className="w-full h-full rounded-full bg-obsidian flex items-center justify-center">
                  <Gem className="w-5 h-5 text-gold" />
                </div>
              </div>
              <span className="font-serif text-lg font-bold text-white tracking-wider">
                JP DIAMOND <span className="text-gold">CHAUFFEURS</span>
              </span>
            </div>

            <p className="text-xs leading-relaxed text-gray-400">
              London’s premier executive private hire chauffeur service specializing in airport transfers, corporate VIP roadshows, and special occasion travel in our flagship Mercedes-Benz S-Class.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <span className="text-[10px] uppercase font-bold tracking-widest text-gold bg-gold/10 border border-gold/30 px-3 py-1 rounded-full flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5" /> Licensed Private Hire
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-widest mb-4 border-b border-white/10 pb-2">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li><a href="#hero" className="hover:text-gold transition-colors">Home Overview</a></li>
              <li><a href="#fleet" className="hover:text-gold transition-colors">Flagship Mercedes S-Class</a></li>
              <li><a href="#services" className="hover:text-gold transition-colors">Airport Transfers & Corporate</a></li>
              <li><a href="#booking" className="hover:text-gold transition-colors">Instant Reservation Engine</a></li>
              <li><a href="#contact" className="hover:text-gold transition-colors">Direct Contact & Support</a></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-widest mb-4 border-b border-white/10 pb-2">
              Direct Contact & Support
            </h4>
            <ul className="space-y-3 text-xs">
              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white/5 border border-gold/30 flex items-center justify-center shrink-0">
                  <Phone className="w-4 h-4 text-gold" />
                </div>
                <div>
                  <span className="text-[10px] text-gray-500 uppercase tracking-widest block">24/7 Telephone</span>
                  <a href="tel:07834388770" className="text-white font-semibold hover:text-gold transition-colors">
                    07834 388770
                  </a>
                </div>
              </li>

              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white/5 border border-gold/30 flex items-center justify-center shrink-0">
                  <Mail className="w-4 h-4 text-gold" />
                </div>
                <div>
                  <span className="text-[10px] text-gray-500 uppercase tracking-widest block">Email Dispatch</span>
                  <a href="mailto:jpdiamondchauffeurs@gmail.com" className="text-white font-semibold hover:text-gold transition-colors break-all">
                    jpdiamondchauffeurs@gmail.com
                  </a>
                </div>
              </li>

              <li className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white/5 border border-gold/30 flex items-center justify-center shrink-0">
                  <MapPin className="w-4 h-4 text-gold" />
                </div>
                <div>
                  <span className="text-[10px] text-gray-500 uppercase tracking-widest block">Headquarters</span>
                  <span className="text-white">Mayfair & London Airport Terminals, UK</span>
                </div>
              </li>
            </ul>
          </div>

          {/* Secure Booking Guarantee */}
          <div>
            <h4 className="font-serif text-sm font-bold text-white uppercase tracking-widest mb-4 border-b border-white/10 pb-2">
              Integrated Technology
            </h4>
            <p className="text-xs text-gray-400 mb-4 leading-relaxed">
              Every booking automatically synchronizes with our real-time Google Calendar system and is processed securely via Stripe.
            </p>
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs text-gray-300">
                <CreditCard className="w-4 h-4 text-gold" />
                <span>Stripe 256-Bit Encrypted Payments</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-300">
                <CalendarCheck className="w-4 h-4 text-gold" />
                <span>Automated Google Calendar Scheduling</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500 gap-4">
          <p>© {new Date().getFullYear()} JP Diamond Chauffeurs. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <span className="hover:text-gray-400 transition-colors cursor-pointer">Privacy Policy</span>
            <span className="hover:text-gray-400 transition-colors cursor-pointer">Terms of Service</span>
            <span className="hover:text-gray-400 transition-colors cursor-pointer">TFL Private Hire License</span>
          </div>
        </div>

      </div>
    </footer>
  );
}

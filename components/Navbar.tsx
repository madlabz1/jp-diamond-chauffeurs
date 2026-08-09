'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { Phone, Calendar, Menu, X, Gem, ShieldCheck } from 'lucide-react';

export default function Navbar({ onOpenBooking }: { onOpenBooking?: () => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 30) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-obsidian/90 backdrop-blur-xl border-b border-gold/20 py-3 shadow-2xl shadow-black/80'
          : 'bg-gradient-to-b from-obsidian/95 via-obsidian/60 to-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-10 h-10 rounded-full bg-gradient-to-br from-gold-light via-gold to-gold-dark p-[1px] shadow-gold-glow flex items-center justify-center transition-transform group-hover:scale-105 duration-300">
              <div className="w-full h-full rounded-full bg-obsidian flex items-center justify-center">
                <Gem className="w-5 h-5 text-gold group-hover:rotate-12 transition-transform duration-300" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg sm:text-xl font-bold tracking-wider text-white flex items-center gap-1.5">
                JP DIAMOND <span className="text-gold font-normal">CHAUFFEURS</span>
              </span>
              <span className="text-[10px] tracking-[0.25em] text-gray-400 uppercase -mt-1 font-medium">
                Executive London Travel
              </span>
            </div>
          </Link>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8">
            <button
              onClick={() => handleNavClick('hero')}
              className="text-sm tracking-wide text-gray-300 hover:text-gold transition-colors duration-200"
            >
              Home
            </button>
            <button
              onClick={() => handleNavClick('fleet')}
              className="text-sm tracking-wide text-gray-300 hover:text-gold transition-colors duration-200"
            >
              Flagship Fleet
            </button>
            <button
              onClick={() => handleNavClick('services')}
              className="text-sm tracking-wide text-gray-300 hover:text-gold transition-colors duration-200"
            >
              Executive Services
            </button>
            <button
              onClick={() => handleNavClick('booking')}
              className="text-sm tracking-wide text-gray-300 hover:text-gold transition-colors duration-200"
            >
              Reservation Engine
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              className="text-sm tracking-wide text-gray-300 hover:text-gold transition-colors duration-200"
            >
              Contact
            </button>
          </nav>

          {/* Right Action Items */}
          <div className="hidden lg:flex items-center gap-6">
            <a
              href="tel:07834388770"
              className="flex items-center gap-2 text-xs font-semibold text-gray-200 hover:text-gold transition-colors group"
            >
              <div className="w-8 h-8 rounded-full bg-white/5 border border-gold/30 flex items-center justify-center group-hover:border-gold group-hover:bg-gold/10 transition-all">
                <Phone className="w-3.5 h-3.5 text-gold" />
              </div>
              <div className="flex flex-col">
                <span className="text-[10px] text-gray-400 uppercase tracking-widest">Direct Line</span>
                <span className="tracking-wider">07834 388770</span>
              </div>
            </a>

            <button
              onClick={() => {
                if (onOpenBooking) onOpenBooking();
                handleNavClick('booking');
              }}
              className="relative px-6 py-2.5 rounded-md font-semibold text-xs uppercase tracking-widest text-obsidian bg-gold-gradient hover:brightness-110 shadow-gold-glow transition-all duration-300 transform hover:-translate-y-0.5 active:translate-y-0 flex items-center gap-2"
            >
              <Calendar className="w-4 h-4" />
              Book Now
            </button>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden text-gray-300 hover:text-gold p-2 rounded-lg bg-white/5 border border-white/10"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-obsidian-200/98 backdrop-blur-2xl border-b border-gold/20 px-6 py-6 transition-all">
          <div className="flex flex-col gap-4">
            <button
              onClick={() => handleNavClick('hero')}
              className="text-left text-base text-gray-200 py-2 border-b border-white/5 hover:text-gold"
            >
              Home
            </button>
            <button
              onClick={() => handleNavClick('fleet')}
              className="text-left text-base text-gray-200 py-2 border-b border-white/5 hover:text-gold"
            >
              Flagship Fleet (S-Class)
            </button>
            <button
              onClick={() => handleNavClick('services')}
              className="text-left text-base text-gray-200 py-2 border-b border-white/5 hover:text-gold"
            >
              Services
            </button>
            <button
              onClick={() => handleNavClick('booking')}
              className="text-left text-base text-gray-200 py-2 border-b border-white/5 hover:text-gold"
            >
              Instant Booking Engine
            </button>
            <button
              onClick={() => handleNavClick('contact')}
              className="text-left text-base text-gray-200 py-2 border-b border-white/5 hover:text-gold"
            >
              Contact Us
            </button>

            <div className="pt-4 flex flex-col gap-3">
              <a
                href="tel:07834388770"
                className="flex items-center justify-center gap-2 py-3 rounded-lg bg-white/5 border border-gold/30 text-white font-medium text-sm"
              >
                <Phone className="w-4 h-4 text-gold" />
                Call 07834 388770
              </a>
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  handleNavClick('booking');
                }}
                className="py-3 rounded-lg bg-gold-gradient text-obsidian font-bold text-sm uppercase tracking-wider shadow-gold-glow"
              >
                Reserve Chauffeur
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}

'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Shield, Star, Clock, ChevronRight, Award, MapPin, Calendar as CalendarIcon, ArrowRight } from 'lucide-react';

export default function Hero() {
  const scrollToBooking = () => {
    const el = document.getElementById('booking');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden bg-obsidian">
      {/* Background Image Container with Gradient Overlays */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/s_class_hero.jpg"
          alt="JP Diamond Chauffeurs - Mercedes-Benz S-Class"
          fill
          priority
          className="object-cover object-center brightness-75 scale-105 transition-transform duration-10000 animate-pulse-subtle"
        />
        {/* Dark Obsidian & Gold Subtle Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-obsidian/70 to-obsidian/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-obsidian via-obsidian/80 to-transparent" />
        <div className="absolute inset-0 bg-glass-radial opacity-40 pointer-events-none" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Hero Headlines */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col items-start"
          >
            {/* VIP License & Quality Badge */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-gold/40 backdrop-blur-md mb-6 shadow-gold-glow">
              <Award className="w-4 h-4 text-gold" />
              <span className="text-xs uppercase tracking-[0.2em] font-semibold text-gold-light">
                Private Hire Licensed Executive Chauffeur
              </span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-[1.1] mb-6">
              The Pinnacle of <br />
              <span className="gold-gradient-text">London Executive</span> Travel.
            </h1>

            {/* Subheadline */}
            <p className="text-lg sm:text-xl text-gray-300 max-w-2xl font-normal leading-relaxed mb-8">
              Bespoke chauffeur services for airport transfers, corporate travel, and special occasions featuring our flagship Black Mercedes-Benz S-Class.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 w-full sm:w-auto">
              <button
                onClick={scrollToBooking}
                className="w-full sm:w-auto px-8 py-4 rounded-lg bg-gold-gradient text-obsidian font-bold text-sm uppercase tracking-widest hover:brightness-110 shadow-gold-glow transition-all duration-300 transform hover:-translate-y-1 flex items-center justify-center gap-3 group"
              >
                <span>Reserve S-Class Now</span>
                <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>

              <a
                href="#fleet"
                className="w-full sm:w-auto px-8 py-4 rounded-lg bg-white/5 hover:bg-white/10 text-white font-medium text-sm border border-white/15 hover:border-gold/40 backdrop-blur-md transition-all duration-300 flex items-center justify-center gap-2"
              >
                Explore Flagship Fleet
              </a>
            </div>

            {/* Key Trust Signals */}
            <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-3 gap-6 w-full max-w-xl">
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold text-gold">100%</span>
                <span className="text-xs text-gray-400 mt-1">Punctuality Guarantee</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold text-gold">S-Class</span>
                <span className="text-xs text-gray-400 mt-1">Flagship Executive Saloon</span>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-2xl font-bold text-gold">24/7</span>
                <span className="text-xs text-gray-400 mt-1">Dedicated Concierge</span>
              </div>
            </div>
          </motion.div>

          {/* Right Floating Quick Quote & Search Card */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="glass-panel p-6 sm:p-8 rounded-2xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-full blur-3xl pointer-events-none" />

              <div className="flex items-center justify-between mb-6 pb-4 border-b border-white/10">
                <div>
                  <h3 className="font-serif text-xl font-bold text-white">Instant Route Quote</h3>
                  <p className="text-xs text-gray-400">Guaranteed fixed executive rate</p>
                </div>
                <div className="px-3 py-1 rounded bg-gold/10 border border-gold/30 text-gold text-xs font-semibold uppercase tracking-wider">
                  Live Rates
                </div>
              </div>

              {/* Quick Route Selector Form */}
              <div className="space-y-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-400 font-semibold mb-1.5 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-gold" /> Pickup Location
                  </label>
                  <select
                    id="hero-pickup"
                    className="w-full bg-obsidian-200 border border-white/15 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-gold transition-colors"
                  >
                    <option value="Heathrow Airport (LHR)">Heathrow Airport (LHR)</option>
                    <option value="Gatwick Airport (LGW)">Gatwick Airport (LGW)</option>
                    <option value="Central London (Mayfair/Kensington)">Central London (Mayfair / Kensington)</option>
                    <option value="Farnborough Airport (FAB)">Farnborough Private Jet Airport</option>
                    <option value="London City Airport (LCY)">London City Airport (LCY)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-400 font-semibold mb-1.5 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-gold" /> Destination
                  </label>
                  <select
                    id="hero-dropoff"
                    className="w-full bg-obsidian-200 border border-white/15 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-gold transition-colors"
                  >
                    <option value="Central London Hotel/Residence">Central London (Hotel / Residence)</option>
                    <option value="Canary Wharf Financial District">Canary Wharf Financial District</option>
                    <option value="Heathrow Airport (LHR)">Heathrow Airport (LHR)</option>
                    <option value="Gatwick Airport (LGW)">Gatwick Airport (LGW)</option>
                  </select>
                </div>

                <button
                  onClick={scrollToBooking}
                  className="w-full mt-2 py-3.5 rounded-lg bg-gold-gradient text-obsidian font-bold text-xs uppercase tracking-widest hover:brightness-110 shadow-gold-glow transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <span>Check Live Availability</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>

              {/* Security Tag */}
              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-xs text-gray-400">
                <span className="flex items-center gap-1">
                  <Shield className="w-3.5 h-3.5 text-gold" /> Flight tracking included
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-gold" /> 60m free airport wait
                </span>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

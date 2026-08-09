'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Sparkles, ShieldCheck, Armchair, EyeOff, Thermometer, Wine, GlassWater, Wifi, CheckCircle2, ChevronRight } from 'lucide-react';

const fleetFeatures = [
  {
    icon: Armchair,
    title: 'Reclining Massage Seats',
    description: 'First-class rear executive seating with multi-contour massage programs, lumbar heating, and leg extensions.',
  },
  {
    icon: EyeOff,
    title: 'Privacy Tinted Windows',
    description: 'Acoustic dark privacy glass and electric side roller blinds ensuring total discretion and confidentiality.',
  },
  {
    icon: Thermometer,
    title: 'Dual-Zone Climate Control',
    description: 'Individual rear climate zoning with ionised air purification and bespoke fragrance diffusion.',
  },
  {
    icon: Wine,
    title: 'Onboard Drinks Cooler',
    description: 'Integrated refrigerated compartment keeping beverages perfectly chilled throughout your journey.',
  },
  {
    icon: GlassWater,
    title: 'Complimentary Moët & Chandon',
    description: 'Ice-cold chilled Champagne served upon request for executive celebrations and special engagements.',
  },
  {
    icon: Wifi,
    title: 'High-Speed Onboard Wi-Fi',
    description: 'Enterprise 5G connectivity, laptop charging points, and vanity mirrors for mobile office productivity.',
  },
];

export default function FleetShowcase() {
  const [activeTab, setActiveTab] = useState<'interior' | 'exterior'>('interior');

  const scrollToBooking = () => {
    const el = document.getElementById('booking');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="fleet" className="py-24 bg-obsidian-200 relative overflow-hidden">
      {/* Glow Orbs */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-gold/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/10 border border-gold/30 text-gold text-xs font-semibold uppercase tracking-widest mb-4">
            <Sparkles className="w-3.5 h-3.5" /> Flagship Executive Saloon
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white mb-4">
            The Black Mercedes-Benz <span className="gold-gradient-text">S-Class</span>
          </h2>
          <p className="text-gray-300 text-base sm:text-lg font-light leading-relaxed">
            Engineered for elite comfort. Our flagship Mercedes-Benz S-Class Long-Wheelbase delivers unrivaled serenity, opulent craft, and state-of-the-art luxury features.
          </p>
        </div>

        {/* Feature Visual Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
          
          {/* Main Visual Showcase Box */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7"
          >
            <div className="glass-panel p-3 rounded-2xl relative overflow-hidden group">
              <div className="relative h-[350px] sm:h-[450px] rounded-xl overflow-hidden">
                <Image
                  src={activeTab === 'interior' ? '/images/s_class_interior.jpg' : '/images/s_class_hero.jpg'}
                  alt="Mercedes S-Class Executive Fleet"
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent opacity-80" />

                {/* View Switcher Overlay Tabs */}
                <div className="absolute top-4 left-4 flex items-center gap-2 p-1 rounded-lg bg-obsidian/80 backdrop-blur-md border border-white/10">
                  <button
                    onClick={() => setActiveTab('interior')}
                    className={`px-4 py-2 rounded-md text-xs font-semibold tracking-wider transition-all ${
                      activeTab === 'interior'
                        ? 'bg-gold-gradient text-obsidian shadow-gold-glow'
                        : 'text-gray-300 hover:text-white'
                    }`}
                  >
                    Executive Cabin
                  </button>
                  <button
                    onClick={() => setActiveTab('exterior')}
                    className={`px-4 py-2 rounded-md text-xs font-semibold tracking-wider transition-all ${
                      activeTab === 'exterior'
                        ? 'bg-gold-gradient text-obsidian shadow-gold-glow'
                        : 'text-gray-300 hover:text-white'
                    }`}
                  >
                    Exterior Styling
                  </button>
                </div>

                {/* Caption Badge */}
                <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between text-white">
                  <div>
                    <span className="text-xs uppercase tracking-widest text-gold font-bold">Long-Wheelbase Executive</span>
                    <h4 className="font-serif text-2xl font-bold text-white">Mercedes-Benz S-Class</h4>
                  </div>
                  <div className="hidden sm:flex items-center gap-2 bg-obsidian/80 border border-gold/30 px-4 py-2 rounded-full backdrop-blur-md">
                    <ShieldCheck className="w-4 h-4 text-gold" />
                    <span className="text-xs font-semibold text-gray-200">Chauffeur Included</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Quick Specifications list */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex flex-col justify-center"
          >
            <h3 className="font-serif text-2xl font-bold text-white mb-4">
              Bespoke Luxury Amenities
            </h3>
            <p className="text-sm text-gray-400 mb-6 leading-relaxed">
              Every detail inside our flagship vehicle is tailored for complete privacy, productivity, and relaxation during your journey across London and the UK.
            </p>

            <ul className="space-y-3 mb-8">
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <span className="text-sm text-gray-200"><strong className="text-white">Max Passengers:</strong> Up to 3 Executive Passengers</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <span className="text-sm text-gray-200"><strong className="text-white">Luggage Capacity:</strong> 2-3 Check-in Suitcases + Hand Baggage</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <span className="text-sm text-gray-200"><strong className="text-white">Chauffeur Amenities:</strong> Bottled Mineral Water, Mints, Charging Cables</span>
              </li>
              <li className="flex items-start gap-3">
                <CheckCircle2 className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <span className="text-sm text-gray-200"><strong className="text-white">Airport Protocol:</strong> Meet & Greet inside Arrivals with Name Board</span>
              </li>
            </ul>

            <button
              onClick={scrollToBooking}
              className="w-full sm:w-auto px-8 py-4 rounded-lg bg-gold-gradient text-obsidian font-bold text-xs uppercase tracking-widest hover:brightness-110 shadow-gold-glow transition-all duration-300 flex items-center justify-center gap-3"
            >
              <span>Request a Bespoke Quote</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </motion.div>

        </div>

        {/* Highlighted Feature Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {fleetFeatures.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-card p-6 rounded-xl relative group hover:border-gold/50"
              >
                <div className="w-12 h-12 rounded-lg bg-gold/10 border border-gold/30 flex items-center justify-center mb-4 group-hover:bg-gold-gradient group-hover:text-obsidian transition-all duration-300">
                  <Icon className="w-6 h-6 text-gold group-hover:text-obsidian transition-colors" />
                </div>
                <h4 className="font-serif text-lg font-bold text-white mb-2 group-hover:text-gold transition-colors">
                  {feature.title}
                </h4>
                <p className="text-xs text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

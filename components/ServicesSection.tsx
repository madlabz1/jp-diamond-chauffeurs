'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Plane, Building2, Clock, Sparkles, Shield, ArrowUpRight } from 'lucide-react';

const services = [
  {
    icon: Plane,
    title: 'London Airport Transfers',
    badge: 'Flight Monitored',
    description: 'Premier executive airport transfers covering Heathrow (LHR), Gatwick (LGW), Farnborough (FAB), London City (LCY), Stansted (STN), and Luton (LTN). Includes 60m free wait time & Meet & Greet.',
    highlights: ['Terminal Meet & Greet', 'Flight Delay Auto-Sync', 'Baggage Assistance'],
  },
  {
    icon: Building2,
    title: 'Corporate Executive Travel',
    badge: 'Discreet & Punctual',
    description: 'Tailored chauffeur solutions for C-Suite executives, roadshows, investor summits, and financial district travel between Mayfair, the City of London, and Canary Wharf.',
    highlights: ['Mobile Office Wi-Fi', 'Confidentiality Assured', 'Priority Account Handling'],
  },
  {
    icon: Clock,
    title: 'Hourly Bespoke Chauffeur',
    badge: 'Ultimate Flexibility',
    description: 'Hire our flagship Mercedes S-Class and private chauffeur by the hour for flexible schedules, multi-stop appointments, shopping excursions, or fine dining evenings.',
    highlights: ['Unlimited Stops', 'Chauffeur Standby', 'Flexible Itinerary'],
  },
  {
    icon: Sparkles,
    title: 'Special Occasions & Galas',
    badge: 'Complimentary Moët',
    description: 'Arrive in luxury at weddings, red carpet premieres, Royal Ascot, Wimbledon, or gala dinners. Features complimentary Moët & Chandon Champagne in onboard drinks cooler.',
    highlights: ['Complimentary Champagne', 'VIP Red Carpet Arrival', 'Bespoke Ribbons/Decoration'],
  },
];

export default function ServicesSection() {
  const scrollToBooking = () => {
    const el = document.getElementById('booking');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="services" className="py-24 bg-obsidian relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 border-b border-white/10 pb-8">
          <div>
            <span className="text-xs uppercase tracking-[0.25em] font-semibold text-gold mb-3 block">
              Luxury Mobility Solutions
            </span>
            <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white">
              Bespoke Executive <span className="gold-gradient-text">Services</span>
            </h2>
          </div>
          <p className="text-gray-400 text-sm max-w-md mt-4 md:mt-0 leading-relaxed">
            Delivering refined private hire experiences tailored strictly to your schedule, privacy, and luxury standards across London.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, idx) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.15 }}
                className="glass-panel p-8 rounded-2xl relative group hover:border-gold/60 transition-all duration-300"
              >
                <div className="flex items-center justify-between mb-6">
                  <div className="w-14 h-14 rounded-xl bg-gold/10 border border-gold/30 flex items-center justify-center group-hover:bg-gold-gradient group-hover:text-obsidian transition-all duration-300">
                    <Icon className="w-7 h-7 text-gold group-hover:text-obsidian transition-colors" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gold text-xs font-semibold uppercase tracking-wider">
                    {service.badge}
                  </span>
                </div>

                <h3 className="font-serif text-2xl font-bold text-white mb-3 group-hover:text-gold transition-colors">
                  {service.title}
                </h3>

                <p className="text-sm text-gray-300 mb-6 leading-relaxed">
                  {service.description}
                </p>

                <div className="space-y-2 mb-8 pt-4 border-t border-white/10">
                  {service.highlights.map((item, i) => (
                    <div key={i} className="flex items-center gap-2 text-xs text-gray-400">
                      <div className="w-1.5 h-1.5 rounded-full bg-gold" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <button
                  onClick={scrollToBooking}
                  className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gold hover:text-gold-light group-hover:translate-x-1 transition-all"
                >
                  <span>Book This Service</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}

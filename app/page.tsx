'use client';

import React from 'react';
import Navbar from '@/components/Navbar';
import Hero from '@/components/Hero';
import FleetShowcase from '@/components/FleetShowcase';
import ServicesSection from '@/components/ServicesSection';
import BookingEngine from '@/components/BookingEngine';
import AIConcierge from '@/components/AIConcierge';
import WhatsAppFloating from '@/components/WhatsAppFloating';
import MobileStickyCTA from '@/components/MobileStickyCTA';
import Footer from '@/components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen bg-obsidian relative">
      {/* Sticky Header Navbar */}
      <Navbar />

      {/* Hero Section */}
      <Hero />

      {/* Flagship Fleet Showcase (Black Mercedes-Benz S-Class) */}
      <FleetShowcase />

      {/* Executive Services (Airports, Corporate, Hourly, Events) */}
      <ServicesSection />

      {/* Interactive Booking Engine */}
      <BookingEngine />

      {/* Floating Interactive Elements */}
      <AIConcierge />
      <WhatsAppFloating />
      <MobileStickyCTA />

      {/* Contact & Legal Footer */}
      <Footer />
    </main>
  );
}

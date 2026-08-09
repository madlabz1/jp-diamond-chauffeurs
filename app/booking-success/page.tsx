'use client';

import React, { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle2, Calendar, Phone, ShieldCheck, Gem, ArrowLeft, Mail } from 'lucide-react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';

function SuccessContent() {
  const searchParams = useSearchParams();
  const bookingId = searchParams.get('booking_id') || 'JPD-CONFIRMED';
  const isMock = searchParams.get('mock') === 'true';

  return (
    <div className="min-h-screen bg-obsidian text-white pt-32 pb-24 flex flex-col justify-center items-center px-4">
      <div className="max-w-xl w-full glass-panel p-8 sm:p-12 rounded-3xl text-center relative overflow-hidden shadow-gold-glow">
        <div className="w-20 h-20 rounded-full bg-gold-gradient p-[1px] mx-auto mb-6 flex items-center justify-center shadow-gold-glow-lg">
          <div className="w-full h-full rounded-full bg-obsidian flex items-center justify-center">
            <CheckCircle2 className="w-10 h-10 text-gold" />
          </div>
        </div>

        <span className="text-xs uppercase tracking-[0.25em] text-gold font-semibold block mb-2">
          Reservation Confirmed
        </span>

        <h1 className="font-serif text-3xl sm:text-4xl font-bold mb-3 text-white">
          Thank You For Choosing JP Diamond Chauffeurs
        </h1>

        <p className="text-sm text-gray-300 mb-8 leading-relaxed">
          Your Mercedes-Benz S-Class executive booking has been reserved and synchronized with our master Google Calendar schedule.
        </p>

        <div className="bg-obsidian-200 border border-gold/30 rounded-2xl p-6 mb-8 text-left space-y-3 text-xs">
          <div className="flex justify-between items-center border-b border-white/10 pb-3">
            <span className="text-gray-400">Booking Reference:</span>
            <span className="font-mono text-gold font-bold text-sm">{bookingId}</span>
          </div>

          <div className="flex justify-between items-center border-b border-white/10 pb-3">
            <span className="text-gray-400">Status:</span>
            <span className="text-emerald-400 font-semibold flex items-center gap-1">
              <ShieldCheck className="w-4 h-4" /> Payment & Calendar Synced
            </span>
          </div>

          <div className="flex justify-between items-center">
            <span className="text-gray-400">Vehicle:</span>
            <span className="text-white font-semibold">Black Mercedes-Benz S-Class</span>
          </div>
        </div>

        {isMock && (
          <div className="p-3 mb-6 bg-gold/10 border border-gold/30 rounded-xl text-[11px] text-gold text-left">
            ℹ️ Demo Mode: Simulated Stripe payment completion and Google Calendar event dispatch.
          </div>
        )}

        <div className="flex flex-col sm:flex-row items-center gap-4 justify-center">
          <Link
            href="/"
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-gold-gradient text-obsidian font-bold text-xs uppercase tracking-widest hover:brightness-110 shadow-gold-glow transition-all flex items-center justify-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" /> Return to Home
          </Link>
          <a
            href="tel:07834388770"
            className="w-full sm:w-auto px-6 py-3.5 rounded-xl bg-white/5 border border-gold/40 text-white font-semibold text-xs uppercase tracking-widest hover:bg-white/10 transition-all flex items-center justify-center gap-2"
          >
            <Phone className="w-4 h-4 text-gold" /> Direct Line: 07834 388770
          </a>
        </div>
      </div>
    </div>
  );
}

export default function BookingSuccessPage() {
  return (
    <>
      <Navbar />
      <Suspense fallback={
        <div className="min-h-screen bg-obsidian flex items-center justify-center text-gold">
          Loading booking confirmation...
        </div>
      }>
        <SuccessContent />
      </Suspense>
      <Footer />
    </>
  );
}

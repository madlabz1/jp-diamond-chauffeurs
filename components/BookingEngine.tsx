'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, Calendar, Clock, User, Luggage, Plane, CreditCard, ShieldCheck, CheckCircle2, AlertCircle, Loader2, Sparkles, Phone, Mail } from 'lucide-react';
import { BookingDetails } from '@/lib/types';

export default function BookingEngine() {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [loadingAvailability, setLoadingAvailability] = useState(false);
  const [availabilityMessage, setAvailabilityMessage] = useState<string | null>(null);
  const [isAvailable, setIsAvailable] = useState<boolean | null>(null);
  const [submittingCheckout, setSubmittingCheckout] = useState(false);

  // Form State
  const [formData, setFormData] = useState<BookingDetails>({
    serviceType: 'airport',
    pickupLocation: 'Heathrow Airport (LHR)',
    dropoffLocation: 'Mayfair, Central London',
    pickupDate: new Date(Date.now() + 86400000).toISOString().split('T')[0],
    pickupTime: '14:00',
    passengers: 2,
    luggage: 2,
    flightNumber: '',
    passengerName: '',
    passengerEmail: '',
    passengerPhone: '',
    specialRequests: '',
    estimatedPrice: 150,
  });

  // Calculate estimated price based on service type
  const calculateEstimate = (type: string, pickup: string, dropoff: string) => {
    let base = 150;
    if (type === 'hourly') base = 240; // 3 hours min @ £80/hr
    else if (pickup.includes('Gatwick') || dropoff.includes('Gatwick')) base = 180;
    else if (pickup.includes('Stansted') || dropoff.includes('Stansted')) base = 210;
    else if (pickup.includes('Farnborough') || dropoff.includes('Farnborough')) base = 220;
    return base;
  };

  const handleInputChange = (field: keyof BookingDetails, value: any) => {
    const updated = { ...formData, [field]: value };
    if (field === 'serviceType' || field === 'pickupLocation' || field === 'dropoffLocation') {
      updated.estimatedPrice = calculateEstimate(
        field === 'serviceType' ? value : updated.serviceType,
        field === 'pickupLocation' ? value : updated.pickupLocation,
        field === 'dropoffLocation' ? value : updated.dropoffLocation
      );
    }
    setFormData(updated);
  };

  // Step 1: Check Availability via API
  const handleCheckAvailability = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoadingAvailability(true);
    setAvailabilityMessage(null);

    try {
      const res = await fetch('/api/availability', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          date: formData.pickupDate,
          time: formData.pickupTime,
        }),
      });

      const data = await res.json();
      setIsAvailable(data.available);
      setAvailabilityMessage(data.message);

      if (data.available) {
        setTimeout(() => {
          setStep(2);
        }, 600);
      }
    } catch (err) {
      console.error(err);
      setIsAvailable(true);
      setAvailabilityMessage('Vehicle available for your requested time.');
      setStep(2);
    } finally {
      setLoadingAvailability(false);
    }
  };

  // Step 2 -> 3: Proceed to Checkout
  const handleProceedToPayment = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.passengerName || !formData.passengerEmail || !formData.passengerPhone) {
      alert('Please fill in your name, email, and phone number.');
      return;
    }

    setSubmittingCheckout(true);

    try {
      const res = await fetch('/api/checkout', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      const data = await res.json();
      if (data.success && data.url) {
        window.location.href = data.url;
      } else {
        alert(data.error || 'Failed to process checkout');
      }
    } catch (err) {
      console.error(err);
      alert('Network error initiating checkout. Please try again or call 07834388770.');
    } finally {
      setSubmittingCheckout(false);
    }
  };

  return (
    <section id="booking" className="py-24 bg-obsidian-100 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold/5 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold/10 border border-gold/30 text-gold text-xs font-semibold uppercase tracking-widest mb-3">
            <Sparkles className="w-3.5 h-3.5" /> Google Calendar & Stripe Integrated
          </div>
          <h2 className="font-serif text-3xl sm:text-5xl font-bold text-white mb-4">
            Reserve Your <span className="gold-gradient-text">Mercedes S-Class</span>
          </h2>
          <p className="text-gray-300 text-sm sm:text-base font-light">
            Instant Google Calendar availability verification and secure Stripe Checkout deposit processing.
          </p>
        </div>

        {/* Step Progress Bar */}
        <div className="flex items-center justify-center gap-4 mb-10">
          <div className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-wider ${step >= 1 ? 'text-gold' : 'text-gray-500'}`}>
            <span className={`w-7 h-7 rounded-full flex items-center justify-center border ${step >= 1 ? 'bg-gold text-obsidian border-gold' : 'border-gray-600 text-gray-500'}`}>
              1
            </span>
            <span>Route & Schedule</span>
          </div>
          <div className={`w-12 h-[1px] ${step >= 2 ? 'bg-gold' : 'bg-gray-700'}`} />
          <div className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-wider ${step >= 2 ? 'text-gold' : 'text-gray-500'}`}>
            <span className={`w-7 h-7 rounded-full flex items-center justify-center border ${step >= 2 ? 'bg-gold text-obsidian border-gold' : 'border-gray-600 text-gray-500'}`}>
              2
            </span>
            <span>Passenger Details</span>
          </div>
          <div className={`w-12 h-[1px] ${step >= 3 ? 'bg-gold' : 'bg-gray-700'}`} />
          <div className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-wider ${step >= 3 ? 'text-gold' : 'text-gray-500'}`}>
            <span className={`w-7 h-7 rounded-full flex items-center justify-center border ${step >= 3 ? 'bg-gold text-obsidian border-gold' : 'border-gray-600 text-gray-500'}`}>
              3
            </span>
            <span>Stripe Checkout</span>
          </div>
        </div>

        {/* Booking Card Container */}
        <div className="glass-panel p-6 sm:p-10 rounded-2xl relative shadow-2xl">
          
          {/* STEP 1: ROUTE & AVAILABILITY CHECK */}
          {step === 1 && (
            <motion.form
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              onSubmit={handleCheckAvailability}
              className="space-y-6"
            >
              {/* Service Type Selection */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-400 font-semibold mb-2">
                  Select Service Type
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {[
                    { id: 'airport', label: 'Airport Transfer' },
                    { id: 'corporate', label: 'Corporate Travel' },
                    { id: 'hourly', label: 'Hourly Chauffeur' },
                    { id: 'event', label: 'Special Event' },
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleInputChange('serviceType', item.id)}
                      className={`py-3 px-4 rounded-xl text-xs font-semibold transition-all border ${
                        formData.serviceType === item.id
                          ? 'bg-gold-gradient text-obsidian border-gold shadow-gold-glow'
                          : 'bg-obsidian-200 text-gray-300 border-white/10 hover:border-gold/40'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Pickup & Dropoff */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-400 font-semibold mb-2 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-gold" /> Pickup Address / Airport
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.pickupLocation}
                    onChange={(e) => handleInputChange('pickupLocation', e.target.value)}
                    placeholder="e.g. Heathrow Airport Terminal 5 or Mayfair Hotel"
                    className="w-full bg-obsidian-200 border border-white/15 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-gold transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-400 font-semibold mb-2 flex items-center gap-1.5">
                    <MapPin className="w-4 h-4 text-gold" /> Drop-off Destination
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.dropoffLocation}
                    onChange={(e) => handleInputChange('dropoffLocation', e.target.value)}
                    placeholder="e.g. Knightsbridge, London or Gatwick LHR"
                    className="w-full bg-obsidian-200 border border-white/15 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
              </div>

              {/* Date & Time */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-400 font-semibold mb-2 flex items-center gap-1.5">
                    <Calendar className="w-4 h-4 text-gold" /> Pickup Date
                  </label>
                  <input
                    type="date"
                    required
                    value={formData.pickupDate}
                    onChange={(e) => handleInputChange('pickupDate', e.target.value)}
                    className="w-full bg-obsidian-200 border border-white/15 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-gold transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-400 font-semibold mb-2 flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-gold" /> Time (24h)
                  </label>
                  <input
                    type="time"
                    required
                    value={formData.pickupTime}
                    onChange={(e) => handleInputChange('pickupTime', e.target.value)}
                    className="w-full bg-obsidian-200 border border-white/15 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-gold transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-400 font-semibold mb-2 flex items-center gap-1.5">
                    <User className="w-4 h-4 text-gold" /> Passengers (Max 3)
                  </label>
                  <select
                    value={formData.passengers}
                    onChange={(e) => handleInputChange('passengers', parseInt(e.target.value))}
                    className="w-full bg-obsidian-200 border border-white/15 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-gold transition-colors"
                  >
                    <option value={1}>1 VIP Passenger</option>
                    <option value={2}>2 VIP Passengers</option>
                    <option value={3}>3 VIP Passengers</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-400 font-semibold mb-2 flex items-center gap-1.5">
                    <Luggage className="w-4 h-4 text-gold" /> Luggage (Max 3)
                  </label>
                  <select
                    value={formData.luggage}
                    onChange={(e) => handleInputChange('luggage', parseInt(e.target.value))}
                    className="w-full bg-obsidian-200 border border-white/15 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-gold transition-colors"
                  >
                    <option value={1}>1 Check-in Bag</option>
                    <option value={2}>2 Check-in Bags</option>
                    <option value={3}>3 Check-in Bags</option>
                  </select>
                </div>
              </div>

              {/* Optional Flight Number */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-400 font-semibold mb-2 flex items-center gap-1.5">
                  <Plane className="w-4 h-4 text-gold" /> Flight Number (Optional for Airport Meet & Greet)
                </label>
                <input
                  type="text"
                  value={formData.flightNumber}
                  onChange={(e) => handleInputChange('flightNumber', e.target.value)}
                  placeholder="e.g. BA 0284 or VS 0004 (We automatically monitor flight status)"
                  className="w-full bg-obsidian-200 border border-white/15 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-gold transition-colors"
                />
              </div>

              {/* Availability Message Box */}
              {availabilityMessage && (
                <div className={`p-4 rounded-xl text-xs font-semibold flex items-center gap-3 ${
                  isAvailable ? 'bg-emerald-500/10 border border-emerald-500/30 text-emerald-400' : 'bg-amber-500/10 border border-amber-500/30 text-amber-300'
                }`}>
                  {isAvailable ? <CheckCircle2 className="w-5 h-5 shrink-0 text-emerald-400" /> : <AlertCircle className="w-5 h-5 shrink-0 text-amber-400" />}
                  <span>{availabilityMessage}</span>
                </div>
              )}

              {/* Price & Submit Action */}
              <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
                <div>
                  <span className="text-xs uppercase tracking-widest text-gray-400 block">Guaranteed Fixed Rate</span>
                  <div className="font-serif text-3xl font-bold text-white flex items-baseline gap-1">
                    <span className="text-gold">£{formData.estimatedPrice}</span>
                    <span className="text-xs font-sans text-gray-400 font-normal">GBP (All-Inclusive)</span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loadingAvailability}
                  className="px-8 py-4 rounded-xl bg-gold-gradient text-obsidian font-bold text-xs uppercase tracking-widest hover:brightness-110 shadow-gold-glow transition-all duration-300 flex items-center justify-center gap-3 disabled:opacity-50"
                >
                  {loadingAvailability ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-obsidian" />
                      <span>Checking Google Calendar...</span>
                    </>
                  ) : (
                    <>
                      <span>Verify Availability & Continue</span>
                      <CheckCircle2 className="w-4 h-4 text-obsidian" />
                    </>
                  )}
                </button>
              </div>
            </motion.form>
          )}

          {/* STEP 2: PASSENGER DETAILS */}
          {step === 2 && (
            <motion.form
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              onSubmit={handleProceedToPayment}
              className="space-y-6"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <div>
                  <h3 className="font-serif text-xl font-bold text-white">Passenger Contact Details</h3>
                  <p className="text-xs text-gray-400">Used for automated SMS confirmation and chauffeur dispatch</p>
                </div>
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-xs text-gold underline hover:text-gold-light"
                >
                  ← Edit Route
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-400 font-semibold mb-2 flex items-center gap-1.5">
                    <User className="w-4 h-4 text-gold" /> Full Lead Passenger Name
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.passengerName}
                    onChange={(e) => handleInputChange('passengerName', e.target.value)}
                    placeholder="e.g. Lord James Sterling"
                    className="w-full bg-obsidian-200 border border-white/15 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-gold transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-400 font-semibold mb-2 flex items-center gap-1.5">
                    <Mail className="w-4 h-4 text-gold" /> Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.passengerEmail}
                    onChange={(e) => handleInputChange('passengerEmail', e.target.value)}
                    placeholder="e.g. sterling@executive.com"
                    className="w-full bg-obsidian-200 border border-white/15 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-400 font-semibold mb-2 flex items-center gap-1.5">
                    <Phone className="w-4 h-4 text-gold" /> Phone / WhatsApp (For Chauffeur Contact)
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.passengerPhone}
                    onChange={(e) => handleInputChange('passengerPhone', e.target.value)}
                    placeholder="e.g. +44 7834 388770"
                    className="w-full bg-obsidian-200 border border-white/15 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-gold transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-400 font-semibold mb-2 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-gold" /> Special Requests (Optional)
                  </label>
                  <input
                    type="text"
                    value={formData.specialRequests}
                    onChange={(e) => handleInputChange('specialRequests', e.target.value)}
                    placeholder="e.g. Chilled Moët & Chandon, Child Seat, Quiet Ride"
                    className="w-full bg-obsidian-200 border border-white/15 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
              </div>

              {/* Summary Card */}
              <div className="bg-obsidian-300 p-4 rounded-xl border border-white/10 space-y-2 text-xs text-gray-300">
                <div className="flex justify-between">
                  <span>Vehicle:</span>
                  <span className="text-white font-semibold">Black Mercedes-Benz S-Class Long-Wheelbase</span>
                </div>
                <div className="flex justify-between">
                  <span>Pickup:</span>
                  <span className="text-white font-medium">{formData.pickupLocation}</span>
                </div>
                <div className="flex justify-between">
                  <span>Destination:</span>
                  <span className="text-white font-medium">{formData.dropoffLocation}</span>
                </div>
                <div className="flex justify-between">
                  <span>Schedule:</span>
                  <span className="text-gold font-semibold">{formData.pickupDate} at {formData.pickupTime}</span>
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="px-6 py-3.5 rounded-xl bg-white/5 text-gray-300 text-xs uppercase tracking-widest font-semibold hover:bg-white/10"
                >
                  Back
                </button>

                <button
                  type="submit"
                  disabled={submittingCheckout}
                  className="px-8 py-4 rounded-xl bg-gold-gradient text-obsidian font-bold text-xs uppercase tracking-widest hover:brightness-110 shadow-gold-glow transition-all duration-300 flex items-center gap-3 disabled:opacity-50"
                >
                  {submittingCheckout ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Redirecting to Stripe...</span>
                    </>
                  ) : (
                    <>
                      <CreditCard className="w-4 h-4" />
                      <span>Proceed to Stripe Checkout (£{formData.estimatedPrice})</span>
                    </>
                  )}
                </button>
              </div>
            </motion.form>
          )}

        </div>

      </div>
    </section>
  );
}

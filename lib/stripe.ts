import Stripe from 'stripe';
import { BookingDetails } from './types';

const stripeSecretKey = process.env.STRIPE_SECRET_KEY || '';

export const stripe = stripeSecretKey
  ? new Stripe(stripeSecretKey, { apiVersion: '2024-06-20' as any })
  : null;

export async function createStripeCheckoutSession(booking: BookingDetails, origin: string) {
  if (stripe) {
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [
        {
          price_data: {
            currency: 'gbp',
            product_data: {
              name: `JP Diamond Chauffeurs - Mercedes S-Class (${booking.serviceType.toUpperCase()})`,
              description: `Pickup: ${booking.pickupLocation} to ${booking.dropoffLocation} on ${booking.pickupDate} at ${booking.pickupTime}`,
            },
            unit_amount: Math.round(booking.estimatedPrice * 100), // in pence
          },
          quantity: 1,
        },
      ],
      mode: 'payment',
      success_url: `${origin}/booking-success?session_id={CHECKOUT_SESSION_ID}&booking_id=${booking.id}`,
      cancel_url: `${origin}/?cancelled=true`,
      metadata: {
        bookingId: booking.id || '',
        passengerName: booking.passengerName,
        passengerEmail: booking.passengerEmail,
        passengerPhone: booking.passengerPhone,
        pickupLocation: booking.pickupLocation,
        dropoffLocation: booking.dropoffLocation,
        pickupDate: booking.pickupDate,
        pickupTime: booking.pickupTime,
        flightNumber: booking.flightNumber || 'N/A',
      },
    });

    return { url: session.url, sessionId: session.id };
  } else {
    // Mock Stripe Checkout URL for immediate dev testing
    console.log('[Stripe Mock] Simulating Checkout session generation for booking:', booking.id);
    const mockSessionId = `cs_test_jpd_${Math.random().toString(36).substring(2, 10)}`;
    return {
      url: `${origin}/booking-success?session_id=${mockSessionId}&booking_id=${booking.id}&mock=true`,
      sessionId: mockSessionId,
    };
  }
}

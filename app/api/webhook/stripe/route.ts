import { NextRequest, NextResponse } from 'next/server';
import { stripe } from '@/lib/stripe';
import { supabase } from '@/lib/supabase';
import { createGoogleCalendarEvent } from '@/lib/googleCalendar';
import { BookingDetails } from '@/lib/types';

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET || '';

export async function POST(req: NextRequest) {
  if (!stripe) {
    return NextResponse.json({ received: true, mock: true });
  }

  const payload = await req.text();
  const signature = req.headers.get('stripe-signature') || '';

  let event;
  try {
    event = stripe.webhooks.constructEvent(payload, signature, webhookSecret);
  } catch (err: any) {
    console.error(`Webhook signature verification failed: ${err.message}`);
    return NextResponse.json({ error: 'Webhook Error' }, { status: 400 });
  }

  if (event.type === 'checkout.session.completed') {
    const session = event.data.object as any;
    const metadata = session.metadata;

    if (metadata && metadata.bookingId) {
      console.log(`[Stripe Webhook] Booking ${metadata.bookingId} payment confirmed.`);

      // Update Supabase status
      if (supabase) {
        await supabase
          .from('bookings')
          .update({ status: 'confirmed', stripeSessionId: session.id })
          .eq('id', metadata.bookingId);
      }

      // Sync Google Calendar Event
      const bookingData: BookingDetails = {
        id: metadata.bookingId,
        passengerName: metadata.passengerName,
        passengerEmail: metadata.passengerEmail,
        passengerPhone: metadata.passengerPhone,
        pickupLocation: metadata.pickupLocation,
        dropoffLocation: metadata.dropoffLocation,
        pickupDate: metadata.pickupDate,
        pickupTime: metadata.pickupTime,
        flightNumber: metadata.flightNumber,
        passengers: 2,
        luggage: 2,
        serviceType: 'corporate',
        estimatedPrice: (session.amount_total || 0) / 100,
      };

      await createGoogleCalendarEvent(bookingData);
    }
  }

  return NextResponse.json({ received: true });
}

import { NextRequest, NextResponse } from 'next/server';
import { saveBookingToDatabase } from '@/lib/supabase';
import { createStripeCheckoutSession } from '@/lib/stripe';
import { createGoogleCalendarEvent } from '@/lib/googleCalendar';
import { BookingDetails } from '@/lib/types';

export async function POST(req: NextRequest) {
  try {
    const bookingData: BookingDetails = await req.json();
    const origin = req.headers.get('origin') || 'http://localhost:3000';

    // 1. Persist booking to Supabase database
    const savedBooking = await saveBookingToDatabase(bookingData);

    // 2. Generate Stripe checkout session
    const stripeResult = await createStripeCheckoutSession(savedBooking, origin);

    // 3. In mock or dev mode without webhooks, trigger calendar sync immediately
    await createGoogleCalendarEvent(savedBooking);

    return NextResponse.json({
      success: true,
      url: stripeResult.url,
      bookingId: savedBooking.id,
      sessionId: stripeResult.sessionId,
    });
  } catch (error: any) {
    console.error('Checkout API error:', error);
    return NextResponse.json(
      { success: false, error: error.message || 'Failed to initiate checkout' },
      { status: 500 }
    );
  }
}

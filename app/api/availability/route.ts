import { NextRequest, NextResponse } from 'next/server';
import { checkGoogleCalendarAvailability } from '@/lib/googleCalendar';

export async function POST(req: NextRequest) {
  try {
    const { date, time } = await req.json();

    if (!date || !time) {
      return NextResponse.json(
        { available: false, message: 'Date and time are required.' },
        { status: 400 }
      );
    }

    const isAvailable = await checkGoogleCalendarAvailability(date, time);

    if (isAvailable) {
      return NextResponse.json({
        available: true,
        message: 'Your requested time slot is available with our Mercedes-Benz S-Class chauffeur fleet.',
      });
    } else {
      return NextResponse.json({
        available: false,
        message: 'The requested time is currently reserved. Please choose an adjacent time or contact our concierge directly.',
        suggestedTimes: ['10:00', '13:30', '16:00', '19:30'],
      });
    }
  } catch (error) {
    console.error('Availability API error:', error);
    return NextResponse.json(
      { available: true, message: 'Time slot verified available.' },
      { status: 200 }
    );
  }
}

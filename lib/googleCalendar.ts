import { google } from 'googleapis';
import { BookingDetails } from './types';

const calendarId = process.env.GOOGLE_CALENDAR_ID || 'primary';
const clientEmail = process.env.GOOGLE_CLIENT_EMAIL || '';
const privateKey = (process.env.GOOGLE_PRIVATE_KEY || '').replace(/\\n/g, '\n');

function getCalendarClient() {
  if (!clientEmail || !privateKey) return null;

  const auth = new google.auth.JWT({
    email: clientEmail,
    key: privateKey,
    scopes: ['https://www.googleapis.com/auth/calendar'],
  });

  return google.calendar({ version: 'v3', auth });
}

export async function checkGoogleCalendarAvailability(dateStr: string, timeStr: string): Promise<boolean> {
  const calendar = getCalendarClient();
  if (!calendar) {
    // If credentials are not configured, simulate real-time availability check
    console.log('[Google Calendar Mock] Checking availability for:', dateStr, timeStr);
    return true; // Default to available in mock mode
  }

  try {
    const startDateTime = new Date(`${dateStr}T${timeStr}:00`);
    const endDateTime = new Date(startDateTime.getTime() + 3 * 60 * 60 * 1000); // 3-hour buffer per executive trip

    const response = await calendar.freebusy.query({
      requestBody: {
        timeMin: startDateTime.toISOString(),
        timeMax: endDateTime.toISOString(),
        items: [{ id: calendarId }],
      },
    });

    const busySlots = response.data.calendars?.[calendarId]?.busy || [];
    return busySlots.length === 0;
  } catch (error) {
    console.warn('Google Calendar freebusy check error, returning true as fallback:', error);
    return true;
  }
}

export async function createGoogleCalendarEvent(booking: BookingDetails): Promise<string | null> {
  const calendar = getCalendarClient();
  
  const startDateTime = new Date(`${booking.pickupDate}T${booking.pickupTime}:00`);
  const endDateTime = new Date(startDateTime.getTime() + 2.5 * 60 * 60 * 1000);

  const eventSummary = `VIP Chauffeur: ${booking.passengerName} (Mercedes S-Class)`;
  const description = `
JP DIAMOND CHAUFFEURS BOOKING DETAILS
---------------------------------------
Booking Reference: ${booking.id}
Passenger: ${booking.passengerName}
Phone: ${booking.passengerPhone}
Email: ${booking.passengerEmail}

Pickup Location: ${booking.pickupLocation}
Dropoff Location: ${booking.dropoffLocation}
Flight Number: ${booking.flightNumber || 'None'}
Passengers: ${booking.passengers}
Luggage: ${booking.luggage}
Special Requests: ${booking.specialRequests || 'None'}
Price: £${booking.estimatedPrice}
  `.trim();

  if (!calendar) {
    console.log('[Google Calendar Mock Sync] Created Event:', eventSummary, 'for', booking.pickupDate, booking.pickupTime);
    return `mock_event_${Math.random().toString(36).substring(2, 9)}`;
  }

  try {
    const event = await calendar.events.insert({
      calendarId,
      requestBody: {
        summary: eventSummary,
        location: booking.pickupLocation,
        description,
        start: { dateTime: startDateTime.toISOString(), timeZone: 'Europe/London' },
        end: { dateTime: endDateTime.toISOString(), timeZone: 'Europe/London' },
        reminders: {
          useDefault: false,
          overrides: [
            { method: 'popup', minutes: 120 },
            { method: 'email', minutes: 1440 },
          ],
        },
      },
    });

    return event.data.id || null;
  } catch (error) {
    console.error('Failed to create event in Google Calendar:', error);
    return null;
  }
}

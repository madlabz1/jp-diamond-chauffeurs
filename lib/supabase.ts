import { createClient } from '@supabase/supabase-js';
import { BookingDetails } from './types';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

export const supabase = supabaseUrl && supabaseAnonKey
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// In-Memory Mock Store for development/testing when Supabase credentials are not set
const mockBookingsStore: BookingDetails[] = [];

export async function saveBookingToDatabase(booking: BookingDetails): Promise<BookingDetails> {
  const newBooking: BookingDetails = {
    ...booking,
    id: booking.id || `JPD-${Math.floor(100000 + Math.random() * 900000)}`,
    status: booking.status || 'pending',
    createdAt: new Date().toISOString(),
  };

  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('bookings')
        .insert([newBooking])
        .select()
        .single();
      
      if (error) {
        console.warn('Supabase insert error, falling back to mock store:', error.message);
        mockBookingsStore.push(newBooking);
        return newBooking;
      }
      return data;
    } catch (e) {
      console.warn('Supabase client exception, using mock store:', e);
      mockBookingsStore.push(newBooking);
      return newBooking;
    }
  } else {
    console.log('[Supabase Mock Store] Saving booking:', newBooking.id);
    mockBookingsStore.push(newBooking);
    return newBooking;
  }
}

export async function getBookingById(bookingId: string): Promise<BookingDetails | null> {
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('bookings')
        .select('*')
        .eq('id', bookingId)
        .single();
      if (!error && data) return data;
    } catch (e) {
      console.warn('Supabase query failed:', e);
    }
  }
  
  return mockBookingsStore.find(b => b.id === bookingId) || null;
}

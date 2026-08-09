-- =============================================
-- JP DIAMOND CHAUFFEURS SUPABASE DATABASE SCHEMA
-- Execute in Supabase SQL Editor
-- =============================================

CREATE TABLE IF NOT EXISTS public.bookings (
  id TEXT PRIMARY KEY,
  service_type TEXT NOT NULL,
  pickup_location TEXT NOT NULL,
  dropoff_location TEXT NOT NULL,
  pickup_date DATE NOT NULL,
  pickup_time TIME NOT NULL,
  passengers INT DEFAULT 2,
  luggage INT DEFAULT 2,
  flight_number TEXT,
  passenger_name TEXT NOT NULL,
  passenger_email TEXT NOT NULL,
  passenger_phone TEXT NOT NULL,
  special_requests TEXT,
  estimated_price NUMERIC(10, 2) NOT NULL,
  status TEXT DEFAULT 'pending',
  stripe_session_id TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Enable RLS
ALTER TABLE public.bookings ENABLE ROW LEVEL SECURITY;

-- Allow anonymous inserts for website reservations
CREATE POLICY "Allow anonymous booking creation"
  ON public.bookings
  FOR INSERT
  WITH CHECK (true);

-- Allow select for booking lookup
CREATE POLICY "Allow public select by id"
  ON public.bookings
  FOR SELECT
  USING (true);

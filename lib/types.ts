export interface BookingDetails {
  id?: string;
  serviceType: 'airport' | 'corporate' | 'hourly' | 'event';
  pickupLocation: string;
  dropoffLocation: string;
  pickupDate: string;
  pickupTime: string;
  passengers: number;
  luggage: number;
  flightNumber?: string;
  passengerName: string;
  passengerEmail: string;
  passengerPhone: string;
  specialRequests?: string;
  estimatedPrice: number;
  status?: 'pending' | 'confirmed' | 'cancelled';
  stripeSessionId?: string;
  createdAt?: string;
}

export interface AvailabilityRequest {
  date: string;
  time: string;
  durationHours?: number;
}

export interface AvailabilityResponse {
  available: boolean;
  message: string;
  suggestedTimes?: string[];
}

export interface ConciergeMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  actionPayload?: {
    pickupLocation?: string;
    dropoffLocation?: string;
    pickupDate?: string;
    scrollToBooking?: boolean;
  };
}

export interface FleetFeature {
  iconName: string;
  title: string;
  description: string;
}

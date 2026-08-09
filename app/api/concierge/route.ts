import { NextRequest, NextResponse } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const { message } = await req.json();
    const query = (message || '').toLowerCase();

    let reply = "";
    let actionPayload: any = undefined;

    if (query.includes('s-class') || query.includes('car') || query.includes('vehicle') || query.includes('features') || query.includes('amenities')) {
      reply = "Our flagship Black Mercedes-Benz S-Class Long-Wheelbase represents the absolute pinnacle of executive travel. Highlights include Reclining Heated Massage Seats, Privacy Tinted Windows, Dual-Zone Climate Control, Onboard Refrigerated Drinks Cooler, High-Speed Wi-Fi, and Complimentary Moët & Chandon Champagne for special engagements.";
    } else if (query.includes('airport') || query.includes('heathrow') || query.includes('gatwick') || query.includes('farnborough') || query.includes('flight')) {
      reply = "For all airport transfers (Heathrow LHR, Gatwick LGW, Farnborough FAB, London City LCY, Luton LTN, Stansted STN), we provide 60 minutes of complimentary waiting time, real-time flight tracking, and an inside terminal Meet & Greet service with a professional uniformed chauffeur.";
      if (query.includes('heathrow')) actionPayload = { pickupLocation: 'Heathrow Airport (LHR)', dropoffLocation: 'Central London' };
      if (query.includes('gatwick')) actionPayload = { pickupLocation: 'Gatwick Airport (LGW)', dropoffLocation: 'Central London' };
    } else if (query.includes('price') || query.includes('cost') || query.includes('quote') || query.includes('rate') || query.includes('how much')) {
      reply = "Our bespoke rates start from £120 for London airport transfers and £75/hour for hourly executive chauffeur hire. Use our interactive booking engine on the page to calculate an instant guaranteed quote with no hidden fees!";
    } else if (query.includes('book') || query.includes('reserve') || query.includes('hire') || query.includes('availability')) {
      reply = "I can guide you right to our instant booking engine below! You can select your pickup date/time, verify availability against our real-time Google Calendar system, and finalize your booking securely via Stripe.";
      actionPayload = { scrollToBooking: true };
    } else if (query.includes('contact') || query.includes('phone') || query.includes('number') || query.includes('email') || query.includes('whatsapp')) {
      reply = "You can contact JP Diamond Chauffeurs 24/7 directly via phone or WhatsApp at 07834388770, or email us at jpdiamondchauffeurs@gmail.com. We are dedicated to providing seamless luxury assistance.";
    } else if (query.includes('champagne') || query.includes('drink') || query.includes('moet') || query.includes('wine')) {
      reply = "Complimentary ice-cold Moët & Chandon Champagne is served in our onboard drinks cooler for special event bookings and executive VIP clients upon request.";
    } else if (query.includes('luggage') || query.includes('passenger') || query.includes('bags') || query.includes('capacity')) {
      reply = "The Mercedes S-Class comfortably accommodates up to 3 VIP passengers in supreme luxury alongside 2 to 3 large check-in suitcases and hand luggage.";
    } else {
      reply = "Welcome to JP Diamond Chauffeurs. As your executive AI Concierge, I can assist you with questions regarding our Black Mercedes-Benz S-Class, airport transfer scheduling, bespoke event quotes, or direct booking. How may I serve you today?";
    }

    return NextResponse.json({
      reply,
      actionPayload,
    });
  } catch (error) {
    console.error('Concierge API error:', error);
    return NextResponse.json(
      { reply: "Thank you for contacting JP Diamond Chauffeurs. Please call us directly on 07834388770 for immediate luxury booking support." },
      { status: 200 }
    );
  }
}


import { NextResponse } from 'next/server';
import { requireRole } from '@/lib/auth';
import { fail } from '@/lib/http';
import { BOOKING_COLUMNS } from '@/lib/bookings';

// GET: bookings of the logged-in user
export async function GET() {
  try {
    const session = await requireRole('user');
    if (session.error) return fail(session.error.message, session.error.status);

    const { supabase, profile } = session;

    const { data: bookings, error } = await supabase
      .from('bookings')
      .select(BOOKING_COLUMNS)
      .eq('user_id', profile.id)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Fetch bookings error:', error);
      return fail('Unable to retrieve bookings.', 500);
    }

    return NextResponse.json({
      success: true,
      count: bookings.length,
      bookings,
    });
  } catch (error) {
    console.error('Bookings API error:', error);
    return fail('Something went wrong while retrieving bookings.', 500);
  }
}

// POST: create a booking request
export async function POST(request: Request) {
  try {
    const session = await requireRole('user');
    if (session.error) return fail(session.error.message, session.error.status);

    const { supabase, profile } = session;

    let body: Record<string, unknown>;

    try {
      body = await request.json();
    } catch {
      return fail('Invalid JSON body.', 400);
    }

    const str = (v: unknown) =>
      typeof v === 'string' ? v.trim() : '';

    const celebrityId = str(body.celebrityId);
    const eventType = str(body.eventType);
    const eventDate = str(body.eventDate);
    const eventTime = str(body.eventTime);
    const eventLocation = str(body.eventLocation);
    const contactNumber = str(body.contactNumber);

    if (
      !celebrityId ||
      !eventType ||
      !eventDate ||
      !eventTime ||
      !eventLocation ||
      !contactNumber
    ) {
      return fail(
        'celebrityId, eventType, eventDate, eventTime, eventLocation and contactNumber are required.',
        400
      );
    }

    if (!/^[0-9]{10}$/.test(contactNumber)) {
      return fail('Contact number must be 10 digits.', 400);
    }

    if (
      !/^\d{4}-\d{2}-\d{2}$/.test(eventDate) ||
      Number.isNaN(Date.parse(eventDate))
    ) {
      return fail('eventDate must be a valid YYYY-MM-DD date.', 400);
    }

    const today = new Date().toISOString().slice(0, 10);

    if (eventDate < today) {
      return fail('Event date cannot be in the past.', 400);
    }

    // Verify selected celebrity
    const { data: celebrity, error: celebrityError } = await supabase
      .from('celebrities')
      .select('id, name')
      .eq('id', celebrityId)
      .eq('status', 'Active')
      .maybeSingle();

    if (celebrityError) {
      console.error('Booking celebrity lookup error:', celebrityError);
      return fail('Unable to verify celebrity.', 500);
    }

    if (!celebrity) {
      return fail('Celebrity not found.', 404);
    }

    // Verify that the selected date and time slot are available
    const { data: availability, error: availabilityError } = await supabase
      .from('celebrity_availability')
      .select('slots')
      .eq('celebrity_id', celebrityId)
      .eq('date', eventDate)
      .maybeSingle();

    if (availabilityError) {
      console.error('Booking availability lookup error:', availabilityError);
      return fail('Unable to verify celebrity availability.', 500);
    }

    if (
      !availability ||
      !Array.isArray(availability.slots) ||
      !availability.slots.includes(eventTime)
    ) {
      return fail(
        'The selected date or time slot is no longer available. Please select another slot.',
        400
      );
    }

    // Insert booking only after availability is verified
    const { data: booking, error } = await supabase
      .from('bookings')
      .insert({
        user_id: profile.id,
        celebrity_id: celebrityId,
        celebrity_name: celebrity.name,
        event_type: eventType,
        event_date: eventDate,
        event_time: new Date(`1970-01-01 ${eventTime.split(' - ')[0]}`)
         .toTimeString()
         .slice(0, 8),
        event_location: eventLocation,
        budget: str(body.budget) || null,
        contact_number: contactNumber,
        requirements: str(body.requirements) || null,
      })
      .select(BOOKING_COLUMNS)
      .single();

    if (error) {
      console.error('Create booking error:', error);
      return fail('Unable to create booking.', 500);
    }

    return NextResponse.json(
      {
        success: true,
        message: 'Booking request submitted.',
        booking,
      },
      { status: 201 }
    );

  } catch (error) {
    console.error('Create booking API error:', error);
    return fail('Something went wrong while creating the booking.', 500);
  }
}

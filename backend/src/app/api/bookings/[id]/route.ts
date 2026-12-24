
import { requireRole } from '@/lib/auth';
import { fail, ok, readJson } from '@/lib/http';
import {
  BOOKING_COLUMNS,
  BOOKING_STATUSES,
  TRANSITIONS,
  type BookingStatus,
} from '@/lib/bookings';

type RouteContext = { params: Promise<{ id: string }> };

// PATCH { "status": "..." }
// user       : Pending Review/Confirmed -> Cancelled (own bookings)
// celebrity  : Pending Review -> Confirmed/Rejected, Confirmed -> Cancelled (own bookings)
// admin      : any status
export async function PATCH(request: Request, { params }: RouteContext) {
  try {
    const { id } = await params;
    const session = await requireRole('user', 'celebrity', 'admin');
    if (session.error) return fail(session.error.message, session.error.status);
    const { supabase, profile } = session;

    const body = await readJson(request);
    if (!body) return fail('Invalid JSON body.', 400);

    const next = body.status;
    if (
      typeof next !== 'string' ||
      !(BOOKING_STATUSES as readonly string[]).includes(next)
    ) {
      return fail(
        `status must be one of: ${BOOKING_STATUSES.join(', ')}.`,
        400
      );
    }

    // RLS limits this read to bookings the caller may see.
    const { data: existing, error: readError } = await supabase
      .from('bookings')
      .select('id, status, user_id')
      .eq('id', id)
      .maybeSingle();

    if (readError) {
      console.error('Read booking error:', readError);
      return fail('Unable to update booking.', 500);
    }

    if (!existing) return fail('Booking not found.', 404);

    if (profile.role !== 'admin') {
      const table =
        profile.role === 'celebrity'
          ? TRANSITIONS.celebrity
          : TRANSITIONS.user;

      const allowed = table[existing.status as BookingStatus] ?? [];

      // A normal user may only act on their own booking.
      if (profile.role === 'user' && existing.user_id !== profile.id) {
        return fail('Booking not found.', 404);
      }

      if (!allowed.includes(next as BookingStatus)) {
        return fail(
          `Cannot change a "${existing.status}" booking to "${next}".`,
          409
        );
      }
    }

    // Update booking status.
    const { data: booking, error } = await supabase
      .from('bookings')
      .update({ status: next })
      .eq('id', id)
      .select(BOOKING_COLUMNS)
      .maybeSingle();

    if (error) {
      console.error('Update booking error:', error);
      return fail('Unable to update booking.', 500);
    }

    if (!booking) {
      return fail('Booking not found or update not permitted.', 404);
    }

    // Automatically record admin activity.
    if (profile.role === 'admin') {
      const action = `booking_${String(next)
        .toLowerCase()
        .replace(/\s+/g, '_')}`;

      const description = `Admin changed booking status from "${existing.status}" to "${next}".`;

      const { error: activityError } = await supabase
        .from('activity_logs')
        .insert({
          action,
          description,
          user_id: profile.id,
        });

      if (activityError) {
        console.error('Booking activity log error:', activityError);
      }
    }

    return ok({ message: 'Booking updated.', booking });
  } catch (error) {
    console.error('Update booking API error:', error);
    return fail('Something went wrong while updating the booking.', 500);
  }
}

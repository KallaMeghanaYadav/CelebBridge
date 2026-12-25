import { requireRole } from '@/lib/auth';
import { fail, ok } from '@/lib/http';

// GET: payments for bookings belonging to the logged-in celebrity
export async function GET() {
  try {
    const session = await requireRole('celebrity');
    if (session.error) {
      return fail(session.error.message, session.error.status);
    }

    const { supabase, profile } = session;

    // Find the celebrity profile linked to this account
    const { data: celebrity, error: celebrityError } = await supabase
      .from('celebrities')
      .select('id')
      .eq('user_id', profile.id)
      .maybeSingle();

    if (celebrityError) {
      console.error('Celebrity lookup error:', celebrityError);
      return fail('Unable to verify celebrity account.', 500);
    }

    if (!celebrity) {
      return fail('No celebrity profile is linked to this account.', 404);
    }

    // Find this celebrity's bookings
    const { data: bookings, error: bookingsError } = await supabase
      .from('bookings')
      .select('id')
      .eq('celebrity_id', celebrity.id);

    if (bookingsError) {
      console.error('Celebrity payment bookings error:', bookingsError);
      return fail('Unable to retrieve bookings.', 500);
    }

    const bookingIds = (bookings || []).map((booking) => booking.id);

    if (bookingIds.length === 0) {
      return ok({ count: 0, payments: [] });
    }

    // Retrieve payments connected to those bookings
    const { data: payments, error: paymentsError } = await supabase
      .from('payments')
      .select('*')
      .in('booking_id', bookingIds)
      .order('created_at', { ascending: false });

    if (paymentsError) {
      console.error('Celebrity payments error:', paymentsError);
      return fail('Unable to retrieve payment information.', 500);
    }

    return ok({
      count: payments.length,
      payments,
    });
  } catch (error) {
    console.error('Celebrity payments API error:', error);
    return fail('Something went wrong while retrieving payments.', 500);
  }
}
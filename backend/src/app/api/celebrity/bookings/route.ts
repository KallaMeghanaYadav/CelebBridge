import { requireRole } from '@/lib/auth';
import { fail, ok } from '@/lib/http';
import { BOOKING_COLUMNS_WITH_USER, BOOKING_STATUSES } from '@/lib/bookings';

// GET /api/celebrity/bookings?status=Pending%20Review
// Booking requests for the logged-in celebrity (scoped by RLS + explicit filter).
export async function GET(request: Request) {
  try {
    const session = await requireRole('celebrity');
    if (session.error) return fail(session.error.message, session.error.status);
    const { supabase, profile } = session;

    const { data: me } = await supabase
      .from('celebrities')
      .select('id')
      .eq('user_id', profile.id)
      .maybeSingle();

    if (!me) return fail('No celebrity profile is linked to this account.', 404);

    const status = new URL(request.url).searchParams.get('status');
    if (status && !(BOOKING_STATUSES as readonly string[]).includes(status)) {
      return fail(`status must be one of: ${BOOKING_STATUSES.join(', ')}.`, 400);
    }

    let query = supabase
      .from('bookings')
      .select(BOOKING_COLUMNS_WITH_USER)
      .eq('celebrity_id', me.id)
      .order('created_at', { ascending: false });
    if (status) query = query.eq('status', status);

    const { data: bookings, error } = await query;
    if (error) {
      console.error('Celebrity bookings error:', error);
      return fail('Unable to retrieve booking requests.', 500);
    }

    return ok({ count: bookings.length, bookings });
  } catch (error) {
    console.error('Celebrity bookings API error:', error);
    return fail('Something went wrong.', 500);
  }
}

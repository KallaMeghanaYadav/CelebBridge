import { requireRole } from '@/lib/auth';
import { fail, ok } from '@/lib/http';
import { BOOKING_COLUMNS_WITH_USER, BOOKING_STATUSES } from '@/lib/bookings';

// GET /api/admin/bookings?status=Confirmed&celebrityId=...
// Status changes go through PATCH /api/bookings/[id] (admin may set any status).
export async function GET(request: Request) {
  try {
    const session = await requireRole('admin');
    if (session.error) return fail(session.error.message, session.error.status);
    const { supabase } = session;

    const params = new URL(request.url).searchParams;
    const status = params.get('status');
    const celebrityId = params.get('celebrityId');

    if (status && !(BOOKING_STATUSES as readonly string[]).includes(status)) {
      return fail(`status must be one of: ${BOOKING_STATUSES.join(', ')}.`, 400);
    }

    let query = supabase
      .from('bookings')
      .select(BOOKING_COLUMNS_WITH_USER)
      .order('created_at', { ascending: false });
    if (status) query = query.eq('status', status);
    if (celebrityId) query = query.eq('celebrity_id', celebrityId);

    const { data: bookings, error } = await query;
    if (error) {
      console.error('Admin bookings error:', error);
      return fail('Unable to retrieve bookings.', 500);
    }

    return ok({ count: bookings.length, bookings });
  } catch (error) {
    console.error('Admin bookings API error:', error);
    return fail('Something went wrong.', 500);
  }
}

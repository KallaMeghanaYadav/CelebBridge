import { requireRole } from '@/lib/auth';
import { fail, ok } from '@/lib/http';
import { BOOKING_STATUSES } from '@/lib/bookings';

// GET: dashboard counts
export async function GET() {
  try {
    const session = await requireRole('admin');
    if (session.error) return fail(session.error.message, session.error.status);
    const { supabase } = session;

    const count = async (table: string, col?: string, val?: string) => {
      let q = supabase.from(table).select('*', { count: 'exact', head: true });
      if (col && val) q = q.eq(col, val);
      const { count: n, error } = await q;
      if (error) throw error;
      return n ?? 0;
    };

    const [users, celebrities, bookings, ...byStatus] = await Promise.all([
      count('profiles', 'role', 'user'),
      count('celebrities', 'status', 'Active'),
      count('bookings'),
      ...BOOKING_STATUSES.map((s) => count('bookings', 'status', s)),
    ]);

    return ok({
      stats: {
        users,
        activeCelebrities: celebrities,
        bookings,
        bookingsByStatus: Object.fromEntries(BOOKING_STATUSES.map((s, i) => [s, byStatus[i]])),
      },
    });
  } catch (error) {
    console.error('Admin stats API error:', error);
    return fail('Something went wrong.', 500);
  }
}

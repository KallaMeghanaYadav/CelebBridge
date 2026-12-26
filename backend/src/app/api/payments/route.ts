
import { requireRole } from '@/lib/auth';
import { fail, ok, readJson } from '@/lib/http';
import { createAdminClient } from '@/lib/admin';

// ========================================
// GET: FETCH PAYMENTS FOR USER OR CELEBRITY
// ========================================

export async function GET() {
  try {
    const session = await requireRole('user', 'celebrity');

    if (session.error) {
      return fail(session.error.message, session.error.status);
    }

    const { supabase, profile } = session;

    let bookingIds: string[] = [];

    // Find bookings belonging to the logged-in user
    if (profile.role === 'user') {
      const { data: bookings, error } = await supabase
        .from('bookings')
        .select('id')
        .eq('user_id', profile.id);

      if (error) {
        console.error('User payment bookings error:', error);
        return fail('Unable to retrieve your bookings.', 500);
      }

      bookingIds = (bookings || []).map((booking) =>
        String(booking.id)
      );
    }

    // Find bookings belonging to the logged-in celebrity
    if (profile.role === 'celebrity') {
      const { data: celebrity, error: celebrityError } =
        await supabase
          .from('celebrities')
          .select('id')
          .eq('user_id', profile.id)
          .maybeSingle();

      if (celebrityError) {
        console.error('Celebrity lookup error:', celebrityError);
        return fail('Unable to verify celebrity account.', 500);
      }

      if (!celebrity) {
        return fail(
          'No celebrity profile is linked to this account.',
          404
        );
      }

      const { data: bookings, error } = await supabase
        .from('bookings')
        .select('id')
        .eq('celebrity_id', celebrity.id);

      if (error) {
        console.error('Celebrity payment bookings error:', error);
        return fail('Unable to retrieve bookings.', 500);
      }

      bookingIds = (bookings || []).map((booking) =>
        String(booking.id)
      );
    }

    if (bookingIds.length === 0) {
      return ok({ count: 0, payments: [] });
    }

    const { data: payments, error: paymentsError } =
      await supabase
        .from('payments')
        .select('*')
        .in('booking_id', bookingIds)
        .order('created_at', { ascending: false });

    if (paymentsError) {
      console.error('Payments fetch error:', paymentsError);
      return fail(
        'Unable to retrieve payment information.',
        500
      );
    }

    return ok({
      count: payments?.length || 0,
      payments: payments || [],
    });
  } catch (error) {
    console.error('Payments GET API error:', error);
    return fail(
      'Something went wrong while retrieving payments.',
      500
    );
  }
}

// ========================================
// POST: CREATE PAYMENT FOR CONFIRMED BOOKING
// ========================================

export async function POST(request: Request) {
  try {
    const session = await requireRole('user');

    if (session.error) {
      return fail(session.error.message, session.error.status);
    }

    const { supabase, profile } = session;
    const body = await readJson(request);

    if (!body) {
      return fail('Invalid JSON body.', 400);
    }

    const bookingId =
      typeof body.booking_id === 'string'
        ? body.booking_id.trim()
        : '';

    if (!bookingId) {
      return fail('Booking ID is required.', 400);
    }

    // Verify booking belongs to the logged-in user
    const { data: booking, error: bookingError } =
      await supabase
        .from('bookings')
        .select(
          'id, user_id, celebrity_id, status, agreed_amount'
        )
        .eq('id', bookingId)
        .eq('user_id', profile.id)
        .maybeSingle();

    if (bookingError) {
      console.error('Payment booking lookup error:', bookingError);
      return fail('Unable to verify booking.', 500);
    }

    if (!booking) {
      return fail('Booking not found.', 404);
    }

    if (booking.status !== 'Confirmed') {
      return fail(
        'Only confirmed bookings can be paid.',
        400
      );
    }

    const amount = Number(booking.agreed_amount);

    if (!Number.isFinite(amount) || amount <= 0) {
      return fail(
        'The celebrity has not entered a valid agreed payment amount yet.',
        400
      );
    }

    // Prevent duplicate active payment records
    const { data: existingPayments, error: existingError } =
      await supabase
        .from('payments')
        .select('id, status')
        .eq('booking_id', bookingId);

    if (existingError) {
      console.error('Existing payment lookup error:', existingError);
      return fail(
        'Unable to check existing payments.',
        500
      );
    }

    const existingActivePayment = (existingPayments || []).find(
      (payment) =>
        ['Pending', 'Paid'].includes(
          String(payment.status)
        )
    );

    if (existingActivePayment) {
      return fail(
        `A ${String(existingActivePayment.status).toLowerCase()} payment record already exists for this booking.`,
        409
      );
    }

    // Create payment record
    const { data: payment, error: paymentError } =
      await supabase
        .from('payments')
        .insert({
          booking_id: bookingId,
          amount,
          currency: 'INR',
          status: 'Pending',
        })
        .select('*')
        .single();

    if (paymentError || !payment) {
      console.error('Create payment error:', paymentError);
      return fail(
        'Unable to create payment record.',
        500
      );
    }

    // Create notifications for user and celebrity
    try {
      const admin = createAdminClient();

      const { data: celebrity, error: celebrityError } =
        await admin
          .from('celebrities')
          .select('user_id, name')
          .eq('id', booking.celebrity_id)
          .maybeSingle();

      if (celebrityError) {
        console.error(
          'Payment celebrity lookup error:',
          celebrityError
        );
      }

      const notificationRows = [
        {
          user_id: profile.id,
          booking_id: bookingId,
          title: 'Payment Record Created',
          message: `Your payment record of ₹${amount.toLocaleString('en-IN')} has been created. Its current status is Pending.`,
          category: 'Payments',
          is_read: false,
        },
      ];

      if (celebrity?.user_id) {
        notificationRows.push({
          user_id: celebrity.user_id,
          booking_id: bookingId,
          title: 'New Payment Record',
          message: `A payment record of ₹${amount.toLocaleString('en-IN')} has been created for your booking. Its current status is Pending.`,
          category: 'Payments',
          is_read: false,
        });
      }

      const { error: notificationError } = await admin
        .from('notifications')
        .insert(notificationRows);

      if (notificationError) {
        console.error(
          'Payment notification error:',
          notificationError
        );
      }
    } catch (notificationError) {
      console.error(
        'Payment notification exception:',
        notificationError
      );
    }

    return ok(
      {
        message: 'Payment record created successfully.',
        payment,
      },
      201
    );

  } catch (error) {
    console.error('Create payment API error:', error);
    return fail(
      'Something went wrong while creating the payment record.',
      500
    );
  }
}

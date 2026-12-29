
import { requireRole } from '@/lib/auth';
import { fail, ok, readJson } from '@/lib/http';
import { createAdminClient } from '@/lib/admin';

export async function POST(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await requireRole('user');

    if (session.error) {
      return fail(session.error.message, session.error.status);
    }

    const { supabase, profile } = session;
    const { id: paymentId } = await params;

    if (!paymentId) {
      return fail('Payment ID is required.', 400);
    }

    const body = await readJson(request);

    if (!body) {
      return fail('Invalid JSON body.', 400);
    }

    const outcome =
      typeof body.outcome === 'string'
        ? body.outcome.trim().toLowerCase()
        : '';

    if (!['success', 'failed'].includes(outcome)) {
      return fail(
        'Outcome must be either success or failed.',
        400
      );
    }

    // STEP 1: Fetch the payment.
    const { data: payment, error: paymentError } =
      await supabase
        .from('payments')
        .select('id, booking_id, amount, status')
        .eq('id', paymentId)
        .maybeSingle();

    if (paymentError) {
      console.error('Payment lookup error:', paymentError);
      return fail('Unable to verify payment.', 500);
    }

    if (!payment) {
      return fail('Payment not found.', 404);
    }

    // STEP 2: Verify that the booking belongs to this user.
    const { data: booking, error: bookingError } =
      await supabase
        .from('bookings')
        .select('id, user_id, celebrity_id')
        .eq('id', payment.booking_id)
        .eq('user_id', profile.id)
        .maybeSingle();

    if (bookingError) {
      console.error('Booking lookup error:', bookingError);
      return fail('Unable to verify booking ownership.', 500);
    }

    if (!booking) {
      return fail(
        'You are not authorized to pay for this booking.',
        403
      );
    }

    // STEP 3: Only Pending payments can be processed.
    if (payment.status !== 'Pending') {
      return fail(
        `This payment cannot be processed because its status is ${payment.status}.`,
        400
      );
    }

    const newStatus =
      outcome === 'success' ? 'Paid' : 'Failed';

    // STEP 4: Update the payment.
    const admin = createAdminClient();

    const { data: updatedPayment, error: updateError } =
      await admin
        .from('payments')
        .update({
          status: newStatus,
        })
        .eq('id', paymentId)
        .eq('status', 'Pending')
        .select('*')
        .maybeSingle();

    if (updateError) {
      console.error('Payment update error:', updateError);
      return fail('Unable to update payment status.', 500);
    }

    if (!updatedPayment) {
      return fail(
        'Payment was already processed. Please refresh and try again.',
        409
      );
    }

    // STEP 5: Send notifications.
    try {
      const { data: celebrity, error: celebrityError } =
        await admin
          .from('celebrities')
          .select('user_id, name')
          .eq('id', booking.celebrity_id)
          .maybeSingle();

      if (celebrityError) {
        console.error(
          'Celebrity lookup error:',
          celebrityError
        );
      }

      const amount = Number(payment.amount);

      const notificationRows = [
        {
          user_id: profile.id,
          booking_id: payment.booking_id,
          title:
            outcome === 'success'
              ? 'Payment Successful'
              : 'Payment Failed',
          message:
            outcome === 'success'
              ? `Your simulated payment of ₹${amount.toLocaleString('en-IN')} was successful.`
              : 'Your simulated payment failed. You can retry the payment.',
          category: 'Payments',
          is_read: false,
        },
      ];

      if (celebrity?.user_id) {
        notificationRows.push({
          user_id: celebrity.user_id,
          booking_id: payment.booking_id,
          title:
            outcome === 'success'
              ? 'Booking Payment Received'
              : 'Booking Payment Failed',
          message:
            outcome === 'success'
              ? `Payment of ₹${amount.toLocaleString('en-IN')} was successfully simulated for your booking.`
              : 'The user payment simulation failed for this booking.',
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

    return ok({
      message:
        outcome === 'success'
          ? 'Simulated payment successful.'
          : 'Simulated payment failed.',
      payment: updatedPayment,
    });

  } catch (error) {
    console.error('Payment simulation API error:', error);

    return fail(
      'Something went wrong while processing the simulated payment.',
      500
    );
  }
}

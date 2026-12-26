import { requireRole } from '@/lib/auth';
import { fail, ok, readJson } from '@/lib/http';
import {
  BOOKING_COLUMNS,
  BOOKING_STATUSES,
  TRANSITIONS,
  type BookingStatus,
} from '@/lib/bookings';
import { createAdminClient } from '../../../../lib/admin';

type RouteContext = { params: Promise<{ id: string }> };

// PATCH { "status": "...", "agreed_amount": 35000 }
//
// user:
// Pending Review / Confirmed -> Cancelled (own bookings)
//
// celebrity:
// Pending Review -> Confirmed / Rejected
// Confirmed -> Cancelled / Completed
// Must provide agreed_amount when confirming.
//
// admin:
// Can update any booking status.

export async function PATCH(request: Request, { params }: RouteContext) {
  try {
    const { id } = await params;

    const session = await requireRole('user', 'celebrity', 'admin');

    if (session.error) {
      return fail(session.error.message, session.error.status);
    }

    const { supabase, profile } = session;

    const body = await readJson(request);

    if (!body) {
      return fail('Invalid JSON body.', 400);
    }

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

    // Validate agreed amount if provided.
    let agreedAmount: number | undefined;

    if (body.agreed_amount !== undefined) {
      agreedAmount = Number(body.agreed_amount);

      if (
        !Number.isFinite(agreedAmount) ||
        agreedAmount <= 0
      ) {
        return fail(
          'Agreed amount must be greater than zero.',
          400
        );
      }
    }

    // A celebrity must enter the agreed amount before confirming.
    if (
      profile.role === 'celebrity' &&
      next === 'Confirmed' &&
      agreedAmount === undefined
    ) {
      return fail(
        'Please enter the agreed amount before accepting the booking.',
        400
      );
    }

    // Read existing booking details.
    const { data: existing, error: readError } = await supabase
      .from('bookings')
      .select('id, status, user_id, celebrity_id')
      .eq('id', id)
      .maybeSingle();

    if (readError) {
      console.error('Read booking error:', readError);
      return fail('Unable to update booking.', 500);
    }

    if (!existing) {
      return fail('Booking not found.', 404);
    }

    if (profile.role !== 'admin') {
      const table =
        profile.role === 'celebrity'
          ? TRANSITIONS.celebrity
          : TRANSITIONS.user;

      const allowed = table[existing.status as BookingStatus] ?? [];

      // Verify that a user is updating their own booking.
      if (
        profile.role === 'user' &&
        existing.user_id !== profile.id
      ) {
        return fail('Booking not found.', 404);
      }

      // Verify that a celebrity owns this booking.
      if (profile.role === 'celebrity') {
        const { data: celebrity, error: celebrityError } =
          await supabase
            .from('celebrities')
            .select('id')
            .eq('id', existing.celebrity_id)
            .eq('user_id', profile.id)
            .maybeSingle();

        if (celebrityError) {
          console.error(
            'Celebrity booking ownership error:',
            celebrityError
          );

          return fail('Unable to verify celebrity booking.', 500);
        }

        if (!celebrity) {
          return fail('Booking not found.', 404);
        }
      }

      if (!allowed.includes(next as BookingStatus)) {
        return fail(
          `Cannot change a "${existing.status}" booking to "${next}".`,
          409
        );
      }
    }

    // Prepare booking update.
    const updateValues: {
      status: BookingStatus;
      agreed_amount?: number;
    } = {
      status: next as BookingStatus,
    };

    if (agreedAmount !== undefined) {
      updateValues.agreed_amount = agreedAmount;
    }

    // Update booking status and agreed amount.
    const { data: booking, error } = await supabase
      .from('bookings')
      .update(updateValues)
      .eq('id', id)
      .select(BOOKING_COLUMNS)
      .maybeSingle();

    if (error) {
      console.error('Update booking error:', error);
      return fail('Unable to update booking.', 500);
    }

    if (!booking) {
      return fail(
        'Booking not found or update not permitted.',
        404
      );
    }

    // Automatically record admin activity.
    if (profile.role === 'admin') {
      const action = `booking_${String(next)
        .toLowerCase()
        .replace(/\s+/g, '_')}`;

      const description =
        `Admin changed booking status from "${existing.status}" to "${next}".`;

      const { error: activityError } = await supabase
        .from('activity_logs')
        .insert({
          action,
          description,
          user_id: profile.id,
        });

      if (activityError) {
        console.error(
          'Booking activity log error:',
          activityError
        );
      }
    }

    // Create notification for the appropriate account.
    try {
      const admin = createAdminClient();

      let recipientId: string | null = null;
      let title = '';
      let message = '';

      if (profile.role === 'user' && next === 'Cancelled') {
        // User cancelled: notify the celebrity.
        const { data: celebrity, error: celebrityError } =
          await admin
            .from('celebrities')
            .select('user_id')
            .eq('id', existing.celebrity_id)
            .maybeSingle();

        if (celebrityError) {
          console.error(
            'Celebrity notification lookup error:',
            celebrityError
          );
        } else {
          recipientId = celebrity?.user_id ?? null;
        }

        title = 'Booking Cancelled';
        message =
          `A user has cancelled their booking request for booking ${id}.`;
      } else if (
        profile.role === 'celebrity' ||
        profile.role === 'admin'
      ) {
        // Celebrity or admin changed status: notify the user.
        recipientId = existing.user_id;

        if (next === 'Confirmed') {
          title = 'Booking Approved!';
          message = agreedAmount !== undefined
            ? `Your booking request has been approved. The agreed amount is ₹${agreedAmount.toLocaleString('en-IN')}.`
            : 'Your booking request has been approved.';
        } else if (next === 'Rejected') {
          title = 'Booking Rejected';
          message = 'Your booking request has been rejected.';
        } else if (next === 'Cancelled') {
          title = 'Booking Cancelled';
          message = 'Your booking has been cancelled.';
        } else if (next === 'Completed') {
          title = 'Booking Completed';
          message = 'Your booking has been marked as completed.';
        } else {
          title = 'Booking Status Updated';
          message =
            `Your booking status has been changed to ${next}.`;
        }
      }

      if (recipientId && title) {
        const { error: notificationError } = await admin
          .from('notifications')
          .insert({
            user_id: recipientId,
            booking_id: String(id),
            title,
            message,
            category: 'Bookings',
            is_read: false,
          });

        if (notificationError) {
          console.error(
            'Booking status notification error:',
            notificationError
          );
        }
      }
    } catch (notificationError) {
      console.error(
        'Booking notification error:',
        notificationError
      );
    }

    return ok({
      message: 'Booking updated.',
      booking,
    });
  } catch (error) {
    console.error('Update booking API error:', error);

    return fail(
      'Something went wrong while updating the booking.',
      500
    );
  }
}
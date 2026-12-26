
import { requireRole } from '@/lib/auth';
import { fail, ok } from '@/lib/http';
import { createAdminClient } from '../../../lib/admin';

// GET: retrieve notifications for the logged-in account
export async function GET() {
  try {
    const session = await requireRole('user', 'celebrity');

    if (session.error) {
      return fail(session.error.message, session.error.status);
    }

    const { profile } = session;
    const admin = createAdminClient();

    const { data: notifications, error } = await admin
      .from('notifications')
      .select(
        'id, user_id, booking_id, title, message, category, is_read, created_at'
      )
      .eq('user_id', profile.id)
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Fetch notifications error:', error);
      return fail('Unable to retrieve notifications.', 500);
    }

    return ok({
      notifications: notifications || [],
    });
  } catch (error) {
    console.error('Notifications GET error:', error);
    return fail('Something went wrong.', 500);
  }
}

// DELETE: clear all notifications for the logged-in account
export async function DELETE() {
  try {
    const session = await requireRole('user', 'celebrity');

    if (session.error) {
      return fail(session.error.message, session.error.status);
    }

    const { profile } = session;
    const admin = createAdminClient();

    const { error } = await admin
      .from('notifications')
      .delete()
      .eq('user_id', profile.id);

    if (error) {
      console.error('Clear notifications error:', error);
      return fail('Unable to clear notifications.', 500);
    }

    return ok({ message: 'Notifications cleared.' });
  } catch (error) {
    console.error('Notifications DELETE error:', error);
    return fail('Something went wrong.', 500);
  }
}

// PATCH: mark all notifications as read for the logged-in account
export async function PATCH() {
  try {
    const session = await requireRole('user', 'celebrity');

    if (session.error) {
      return fail(session.error.message, session.error.status);
    }

    const { profile } = session;
    const admin = createAdminClient();

    const { error } = await admin
      .from('notifications')
      .update({ is_read: true })
      .eq('user_id', profile.id)
      .eq('is_read', false);

    if (error) {
      console.error('Mark all notifications read error:', error);
      return fail('Unable to mark all notifications as read.', 500);
    }

    return ok({
      message: 'All notifications marked as read.',
    });
  } catch (error) {
    console.error('Mark all notifications error:', error);
    return fail('Something went wrong.', 500);
  }
}
